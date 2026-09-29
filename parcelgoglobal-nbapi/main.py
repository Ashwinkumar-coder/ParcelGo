import os
import json
import razorpay
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from databases import Database
import sqlalchemy
from datetime import datetime

load_dotenv()

# Database Setup
DATABASE_URL = os.getenv("DATABASE_URL", "mysql+aiomysql://parcelgonb:ParcelGnb%401234%24%24@127.0.0.1:3306/parcelgonb")
database = Database(DATABASE_URL)
metadata = sqlalchemy.MetaData()

orders_table = sqlalchemy.Table(
    "orders",
    metadata,
    sqlalchemy.Column("id", sqlalchemy.Integer, primary_key=True, autoincrement=True),
    sqlalchemy.Column("customer_name", sqlalchemy.String(255)),
    sqlalchemy.Column("customer_email", sqlalchemy.String(255)),
    sqlalchemy.Column("customer_phone", sqlalchemy.String(50)),
    sqlalchemy.Column("flight_details", sqlalchemy.JSON),
    sqlalchemy.Column("shipment_details", sqlalchemy.JSON),
    sqlalchemy.Column("delivery_address", sqlalchemy.JSON),
    sqlalchemy.Column("pricing", sqlalchemy.JSON),
    sqlalchemy.Column("razorpay_order_id", sqlalchemy.String(255), nullable=True),
    sqlalchemy.Column("razorpay_payment_id", sqlalchemy.String(255), nullable=True),
    sqlalchemy.Column("payment_status", sqlalchemy.String(50), default="pending"),
    sqlalchemy.Column("created_at", sqlalchemy.DateTime, default=datetime.utcnow),
)

app = FastAPI(title="ParcelGo Global NB API")

@app.on_event("startup")
async def startup():
    # Attempt to connect to the database and create tables if they don't exist
    try:
        engine = sqlalchemy.create_engine(DATABASE_URL.replace("+aiomysql", "+pymysql"))
        metadata.create_all(engine)
    except Exception as e:
        print(f"Failed to create tables: {e}")
    await database.connect()

@app.on_event("shutdown")
async def shutdown():
    await database.disconnect()

# Fix the CORS error by allowing the frontend domain
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://www.parcelgoglobal.com", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Razorpay Client
RAZORPAY_KEY_ID = os.getenv("RAZORPAY_KEY_ID", "")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET", "")
razorpay_client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))

# --- Pydantic Models based on the exact JSON payload agreed upon ---
class Customer(BaseModel):
    full_name: str
    email: str
    contact_number: str

class FlightDetails(BaseModel):
    arrival_airport: str
    airline: str
    flight_number: str
    arrival_date: str
    expected_arrival_time: str

class ShipmentDetails(BaseModel):
    mode: str
    weight_kg: int
    pieces_count: int

class Delivery(BaseModel):
    address: str
    pin_code: str
    country: str
    recipient_name: str
    recipient_phone: str

class Pricing(BaseModel):
    currency: str
    base_fare: float
    gst_amount: float
    platform_fee: float
    total_amount: float

class CreateOrderRequest(BaseModel):
    customer: Customer
    flight_details: FlightDetails
    shipment_details: ShipmentDetails
    delivery: Delivery
    pricing: Pricing

class OrderDetailsRequest(BaseModel):
    order_id: str

class VerifyPaymentRequest(BaseModel):
    order_id: str
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str

# --- API Endpoints ---

@app.post("/api/v1/nobag/create-order")
async def create_order(request: CreateOrderRequest):
    # Insert order into database with "pending" status
    query = orders_table.insert().values(
        customer_name=request.customer.full_name,
        customer_email=request.customer.email,
        customer_phone=request.customer.contact_number,
        flight_details=request.flight_details.dict(),
        shipment_details=request.shipment_details.dict(),
        delivery_address=request.delivery.dict(),
        pricing=request.pricing.dict(),
        payment_status="pending",
        created_at=datetime.utcnow()
    )
    
    try:
        order_id = await database.execute(query)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

    # Generate the Razorpay order using the total amount
    amount_paise = int(request.pricing.total_amount * 100)
    try:
        rzp_order = razorpay_client.order.create({
            "amount": amount_paise,
            "currency": request.pricing.currency,
            "receipt": f"receipt_{order_id}"
        })
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Razorpay integration error: {str(e)}")

    # Update the row with the razorpay order id
    update_query = orders_table.update().where(orders_table.c.id == order_id).values(
        razorpay_order_id=rzp_order["id"]
    )
    await database.execute(update_query)

    return {
        "order_id": str(order_id),
        "razorpay_order_id": rzp_order["id"]
    }

@app.post("/api/v1/nobag/verify-payment")
async def verify_payment(req: VerifyPaymentRequest):
    # Verify the signature generated by Razorpay
    try:
        razorpay_client.utility.verify_payment_signature({
            'razorpay_order_id': req.razorpay_order_id,
            'razorpay_payment_id': req.razorpay_payment_id,
            'razorpay_signature': req.razorpay_signature
        })
    except razorpay.errors.SignatureVerificationError:
        raise HTTPException(status_code=400, detail="Invalid payment signature")
    
    # Update the database order status to paid
    try:
        update_query = orders_table.update().where(orders_table.c.id == int(req.order_id)).values(
            payment_status="success",
            razorpay_payment_id=req.razorpay_payment_id
        )
        await database.execute(update_query)
    except Exception as e:
        # Payment verified but DB update failed
        pass

    return {
        "status": "success", 
        "message": "Payment verified successfully", 
        "order_id": req.order_id
    }

@app.post("/api/v1/nobag/orders/details")
async def order_details(req: OrderDetailsRequest):
    # Fetch details from database
    try:
        query = orders_table.select().where(orders_table.c.id == int(req.order_id))
        order = await database.fetch_one(query)
        if not order:
            raise HTTPException(status_code=404, detail="Order not found")
        return dict(order)
    except Exception:
        raise HTTPException(status_code=404, detail="Order not found or database unreachable")

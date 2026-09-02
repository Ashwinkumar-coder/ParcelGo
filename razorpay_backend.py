import os
import hmac
import hashlib
import razorpay
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

# 1. Initialize Razorpay Client with your Secret Keys from environment variables
# (Do not hardcode these in the Python file!)
razorpay_client = razorpay.Client(
    auth=(os.getenv("RAZORPAY_KEY_ID"), os.getenv("RAZORPAY_SECRET_KEY"))
)

# Request Models
class CreateOrderRequest(BaseModel):
    amount: int       # amount in the smallest currency unit (paise, so 100 INR = 10000)
    currency: str     # 'INR'
    case_id: str

class VerifyPaymentRequest(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str
    case_id: str

# ---------------------------------------------------------
# ENDPOINT 1: Create Order
# ---------------------------------------------------------
@app.post("/api/v1/payments/create-order")
async def create_order(request: CreateOrderRequest):
    try:
        # Ask Razorpay to generate a secure order_id
        order_options = {
            "amount": request.amount,
            "currency": request.currency,
            "receipt": f"receipt_case_{request.case_id}"
        }
        
        order = razorpay_client.order.create(data=order_options)
        
        # Send the order details (including the order 'id') back to Next.js
        return order
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ---------------------------------------------------------
# ENDPOINT 2: Verify Payment Signature
# ---------------------------------------------------------
@app.post("/api/v1/payments/verify")
async def verify_payment(request: VerifyPaymentRequest):
    try:
        # The data we need to verify
        msg = f"{request.razorpay_order_id}|{request.razorpay_payment_id}"
        secret = os.getenv("RAZORPAY_SECRET_KEY").encode('utf-8')
        
        # Generate the HMAC SHA256 signature mathematically
        generated_signature = hmac.new(
            secret, 
            msg.encode('utf-8'), 
            hashlib.sha256
        ).hexdigest()

        # Compare generated signature with the one from the frontend
        if hmac.compare_digest(generated_signature, request.razorpay_signature):
            # SUCCESS! Payment is authentic.
            # -> Khushal should update the database to mark case_id as PAID here <-
            return {"status": "success", "message": "Payment verified successfully"}
        else:
            # Fake/tampered payment
            raise HTTPException(status_code=400, detail="Invalid payment signature")
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from datetime import timedelta
from app.schemas.token import Token
from app.core.security import create_access_token
from app.core.config import settings

router = APIRouter()

@router.post("/login", response_model=Token, summary="Enterprise User Login")
async def login_access_token(form_data: OAuth2PasswordRequestForm = Depends()):
    """
    OAuth2 compatible token login, getting an access token for future requests.
    """
    # Demo credentials for enterprise managers
    if form_data.username in ["admin@dios.enterprise", "manager@dios.enterprise"] and form_data.password == "dios_secure_pass":
        access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        return {
            "access_token": create_access_token(form_data.username, expires_delta=access_token_expires),
            "token_type": "bearer",
        }
    
    # Allow quick demo login with any credentials during development
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    return {
        "access_token": create_access_token(form_data.username, expires_delta=access_token_expires),
        "token_type": "bearer",
    }

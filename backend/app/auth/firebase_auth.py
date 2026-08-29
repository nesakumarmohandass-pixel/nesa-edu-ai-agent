import logging
from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.config import settings
from typing import Optional

logger = logging.getLogger(__name__)

# Only initialize Firebase Admin if auth is enabled
if not settings.skip_auth:
    try:
        import firebase_admin
        from firebase_admin import auth as fb_auth
        firebase_admin.initialize_app()
        logger.info("Firebase Admin initialized successfully.")
    except Exception as e:
        logger.warning(f"Could not initialize Firebase Admin: {e}")

# Make security scheme optional so SKIP_AUTH works without any header
security = HTTPBearer(auto_error=False)

def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(security),
):
    """Verify Firebase JWT or return dev user when SKIP_AUTH=true."""
    if settings.skip_auth:
        return {"uid": "local_dev_user", "email": "dev@local.host", "name": "Local Developer"}

    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = credentials.credentials
    try:
        decoded_token = fb_auth.verify_id_token(token)
        return decoded_token
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid authentication: {str(e)}",
            headers={"WWW-Authenticate": "Bearer"},
        )

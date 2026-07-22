# [LEVEL 0 - REFERENCE] Shared FastAPI dependencies
#
# Learning objective: FastAPI's Depends() is a dependency injection system.
# Compare with Laravel's service container or constructor injection in PHP frameworks.
# Key difference: FastAPI resolves dependencies at request time, not at app startup.
#
# The 'get_current_user' dependency is used in routes that require authentication:
#   async def my_route(current_user: User = Depends(get_current_user))
# FastAPI automatically reads the Authorization header, validates the JWT,
# and injects the User object into the route function.

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.database import get_db
from app.models.user import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/token")


async def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db),
) -> User:
    """
    Validates the JWT token from the Authorization header and returns the current user.

    This is injected into protected routes as: Depends(get_current_user)
    If the token is invalid or expired, FastAPI automatically returns 401.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(
            token,
            settings.secret_key,
            algorithms=[settings.algorithm],
        )
        user_id: str | None = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if user is None:
        raise credentials_exception
    return user

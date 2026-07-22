"""
Password Reset Script

This script allows you to reset the password for a user in the database.
Run it from inside the Docker backend container:
    docker compose exec backend python reset_password.py
"""

import asyncio
import sys

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import AsyncSessionLocal
from app.models.user import User
from app.routers.auth import hash_password


async def list_users(db: AsyncSession) -> list[User]:
    """List all users in the database."""
    result = await db.execute(select(User))
    users = result.scalars().all()
    return users


async def update_user_password(db: AsyncSession, email: str, new_password: str) -> bool:
    """Update the password for a user with the given email."""
    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()
    
    if not user:
        return False
    
    # Hash the new password using the same function as registration
    user.hashed_password = hash_password(new_password)
    await db.commit()
    return True


async def main():
    """Main function to reset user password."""
    print("=" * 60)
    print("Password Reset Tool")
    print("=" * 60)
    print()
    
    async with AsyncSessionLocal() as db:
        # List all users
        users = await list_users(db)
        
        if not users:
            print("❌ No users found in the database.")
            print("   Please register a user first via the API or frontend.")
            sys.exit(1)
        
        print(f"Found {len(users)} user(s) in the database:")
        print()
        for i, user in enumerate(users, 1):
            print(f"{i}. Email: {user.email}")
            print(f"   Name:  {user.name}")
            print(f"   ID:    {user.id}")
            print(f"   Created: {user.created_at}")
            print()
        
        # Get email from user
        print("-" * 60)
        email = input("Enter the email address of the user to reset: ").strip()
        
        if not email:
            print("❌ Email cannot be empty.")
            sys.exit(1)
        
        # Get new password
        new_password = input("Enter the new password: ").strip()
        
        if not new_password:
            print("❌ Password cannot be empty.")
            sys.exit(1)
        
        # Confirm
        confirm = input(f"\n⚠️  Reset password for '{email}'? (yes/no): ").strip().lower()
        
        if confirm not in ["yes", "y"]:
            print("❌ Password reset cancelled.")
            sys.exit(0)
        
        # Update password
        success = await update_user_password(db, email, new_password)
        
        if success:
            print()
            print("=" * 60)
            print("✅ Password updated successfully!")
            print("=" * 60)
            print(f"   Email: {email}")
            print(f"   New password: {new_password}")
            print()
            print("You can now login with these credentials.")
        else:
            print()
            print(f"❌ User with email '{email}' not found.")
            sys.exit(1)


if __name__ == "__main__":
    asyncio.run(main())

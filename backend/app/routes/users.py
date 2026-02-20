from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..services import UserService
from ..dependencies import get_current_admin
from ..models import User

router = APIRouter(prefix="/users", tags=["Users"])

@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(
    user_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin)
):
    if not UserService.delete_user(db, user_id):
        raise HTTPException(status_code=404, detail="User not found")
    return None

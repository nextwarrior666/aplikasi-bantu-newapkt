package services

import (
	"backend/models"
	"backend/repositories"
	"time"
)

func GetAllAppUsers() ([]models.AppUser, error) {

	return repositories.GetAllAppUsers()
}

func GetAppUserByID(id uint) (*models.AppUser, error) {

	return repositories.GetAppUserByID(id)
}

func CreateAppUser(
	user *models.AppUser,
) error {

	now := time.Now()

	user.CreateDate = now
	user.UpdateDate = now

	if user.IsActive == "" {
		user.IsActive = "1"
	}

	if user.IsLogin == "" {
		user.IsLogin = "0"
	}

	return repositories.CreateAppUser(user)
}

func UpdateAppUser(
	id uint,
	payload *models.AppUser,
) error {

	user, err :=
		repositories.GetAppUserByID(id)

	if err != nil {
		return err
	}

	user.Username =
		payload.Username

	user.EmployeeName =
		payload.EmployeeName

	user.NIP =
		payload.NIP

	user.Email =
		payload.Email

	user.Phone =
		payload.Phone

	user.Mobile =
		payload.Mobile

	user.Address =
		payload.Address

	user.PositionID =
		payload.PositionID

	user.UnitID =
		payload.UnitID

	user.IsActive =
		payload.IsActive

	user.UpdateDate =
		time.Now()

	return repositories.UpdateAppUser(
		user,
	)
}

func DeleteAppUser(
	id uint,
) error {

	return repositories.DeleteAppUser(
		id,
	)
}

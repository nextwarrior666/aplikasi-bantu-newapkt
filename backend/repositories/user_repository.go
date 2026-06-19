package repositories

import (
	"backend/config"
	"backend/models"
)

func GetAllAppUsers() ([]models.AppUser, error) {

	var users []models.AppUser

	err :=
		config.DBAPKT.
			Order("userid DESC").
			Find(&users).
			Error

	return users, err
}

func GetAppUserByID(
	id uint,
) (*models.AppUser, error) {

	var user models.AppUser

	err :=
		config.DBAPKT.
			Where(
				"userid = ?",
				id,
			).
			First(&user).
			Error

	if err != nil {
		return nil, err
	}

	return &user, nil
}

func CreateAppUser(
	user *models.AppUser,
) error {

	return config.DBAPKT.
		Create(user).
		Error
}

func UpdateAppUser(
	user *models.AppUser,
) error {

	return config.DBAPKT.
		Model(&models.AppUser{}).
		Where(
			"userid = ?",
			user.ID,
		).
		Updates(
			map[string]interface{}{
				"username":     user.Username,
				"employeename": user.EmployeeName,
				"nip":          user.NIP,
				"email":        user.Email,
				"phone":        user.Phone,
				"mobile":       user.Mobile,
				"address":      user.Address,
				"positionid":   user.PositionID,
				"unitid":       user.UnitID,
				"isactive":     user.IsActive,
				"updatedate":   user.UpdateDate,
			},
		).Error
}

func DeleteAppUser(
	id uint,
) error {

	// HARD DELETE

	return config.DBAPKT.
		Delete(
			&models.AppUser{},
			"userid = ?",
			id,
		).Error

}

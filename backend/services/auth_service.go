package services

import (
	"backend/config"
	"backend/models"

	"golang.org/x/crypto/bcrypt"
)

// LOGIN
func Login(username string, password string) (*models.UserLogin, error) {

	var user models.UserLogin

	err := config.DBBantu.
		Where("username = ?", username).
		First(&user).Error

	if err != nil {
		return nil, err
	}

	err = bcrypt.CompareHashAndPassword(
		[]byte(user.Password),
		[]byte(password),
	)

	if err != nil {
		return nil, err
	}

	return &user, nil
}

// SELF RESET PASSWORD
func ResetPassword(userid int64, oldPassword string, newPassword string) error {

	var user models.UserLogin

	if err := config.DBBantu.First(&user, userid).Error; err != nil {
		return err
	}

	err := bcrypt.CompareHashAndPassword(
		[]byte(user.Password),
		[]byte(oldPassword),
	)

	if err != nil {
		return err
	}

	hash, err := bcrypt.GenerateFromPassword(
		[]byte(newPassword),
		bcrypt.DefaultCost,
	)

	if err != nil {
		return err
	}

	user.Password = string(hash)

	return config.DBBantu.Save(&user).Error
}

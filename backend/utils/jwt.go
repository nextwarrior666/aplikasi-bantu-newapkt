package utils

import (
	"time"

	"github.com/golang-jwt/jwt/v5"
)

var SECRET_KEY = []byte("SECRET123")

func GenerateToken(
	userId int,
	username string,
) (string, error) {

	token := jwt.NewWithClaims(
		jwt.SigningMethodHS256,
		jwt.MapClaims{
			"id":       userId,
			"username": username,
			"exp":      time.Now().Add(time.Hour * 24).Unix(),
		},
	)

	return token.SignedString(SECRET_KEY)
}

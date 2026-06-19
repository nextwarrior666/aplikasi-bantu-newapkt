package controllers

import (
	"backend/config"
	"backend/models"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
)

// GET ALL
func GetUserLogin(c *gin.Context) {

	var users []models.UserLogin

	config.DBBantu.
		Select("id, userid, username, role, nama").
		Order("id DESC").
		Find(&users)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    users,
	})
}

// GET BY ID
func GetUserLoginByID(c *gin.Context) {

	id := c.Param("id")

	var user models.UserLogin

	err := config.DBBantu.
		Select("id, userid, username, role, nama").
		First(&user, id).Error

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"message": "User tidak ditemukan"})
		return
	}

	c.JSON(http.StatusOK, user)
}

// CREATE
func CreateUserLogin(c *gin.Context) {

	var req struct {
		UserID   int64  `json:"userid"`
		Username string `json:"username"`
		Password string `json:"password"`
		Role     string `json:"role"`
		Nama     string `json:"nama"`
	}

	c.ShouldBindJSON(&req)

	hash, _ := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)

	user := models.UserLogin{
		UserID:   req.UserID,
		Username: req.Username,
		Password: string(hash),
		Role:     req.Role,
		Nama:     req.Nama,
	}

	config.DBBantu.Create(&user)

	c.JSON(http.StatusOK, gin.H{"message": "User berhasil dibuat"})
}

// UPDATE
func UpdateUserLogin(c *gin.Context) {

	id := c.Param("id")

	var req struct {
		UserID   int64  `json:"userid"`
		Username string `json:"username"`
		Role     string `json:"role"`
		Nama     string `json:"nama"`
	}

	c.ShouldBindJSON(&req)

	config.DBBantu.
		Model(&models.UserLogin{}).
		Where("id = ?", id).
		Updates(req)

	c.JSON(http.StatusOK, gin.H{"message": "User berhasil diupdate"})
}

// DELETE
func DeleteUserLogin(c *gin.Context) {

	id := c.Param("id")

	config.DBBantu.Delete(&models.UserLogin{}, id)

	c.JSON(http.StatusOK, gin.H{"message": "User berhasil dihapus"})
}

func AdminResetPasswordUserLogin(c *gin.Context) {

	id := c.Param("id")

	type Request struct {
		Password string `json:"password"`
	}

	var req Request

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "Request tidak valid",
		})
		return
	}

	hash, err := bcrypt.GenerateFromPassword(
		[]byte(req.Password),
		bcrypt.DefaultCost,
	)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"message": "Gagal hash password",
		})
		return
	}

	err = config.DBBantu.
		Model(&models.UserLogin{}).
		Where("id = ?", id).
		Update("password", string(hash)).Error

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Password user berhasil direset oleh admin",
	})
}

func ResetPasswordUserLogin(c *gin.Context) {
	id := c.Param("id")

	type Request struct {
		Password string `json:"password"`
	}

	var req Request

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	hash, _ := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)

	err := config.DBBantu.Model(&models.UserLogin{}).
		Where("id = ?", id).
		Update("password", string(hash)).Error

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Password berhasil direset",
	})
}

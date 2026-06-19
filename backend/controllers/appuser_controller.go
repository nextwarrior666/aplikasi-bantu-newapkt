package controllers

import (
	"backend/models"
	"backend/services"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func GetAppUsers(c *gin.Context) {

	users, err :=
		services.GetAllAppUsers()

	if err != nil {

		c.JSON(
			http.StatusInternalServerError,
			gin.H{
				"message": err.Error(),
			},
		)

		return
	}

	c.JSON(
		http.StatusOK,
		users,
	)
}

func GetAppUserByID(c *gin.Context) {

	idParam := c.Param("id")

	id64, err :=
		strconv.ParseUint(
			idParam,
			10,
			64,
		)

	if err != nil {

		c.JSON(
			http.StatusBadRequest,
			gin.H{
				"message": "ID tidak valid",
			},
		)

		return
	}

	user, err :=
		services.GetAppUserByID(
			uint(id64),
		)

	if err != nil {

		c.JSON(
			http.StatusNotFound,
			gin.H{
				"message": "User tidak ditemukan",
			},
		)

		return
	}

	c.JSON(
		http.StatusOK,
		user,
	)
}

func CreateAppUser(c *gin.Context) {

	var user models.AppUser

	if err :=
		c.ShouldBindJSON(
			&user,
		); err != nil {

		c.JSON(
			http.StatusBadRequest,
			gin.H{
				"message": err.Error(),
			},
		)

		return
	}

	err :=
		services.CreateAppUser(
			&user,
		)

	if err != nil {

		c.JSON(
			http.StatusInternalServerError,
			gin.H{
				"message": err.Error(),
			},
		)

		return
	}

	c.JSON(
		http.StatusCreated,
		gin.H{
			"message": "User berhasil disimpan",
			"data":    user,
		},
	)
}

func UpdateAppUser(c *gin.Context) {

	idParam := c.Param("id")

	id64, err :=
		strconv.ParseUint(
			idParam,
			10,
			64,
		)

	if err != nil {

		c.JSON(
			http.StatusBadRequest,
			gin.H{
				"message": "ID tidak valid",
			},
		)

		return
	}

	var payload models.AppUser

	if err :=
		c.ShouldBindJSON(
			&payload,
		); err != nil {

		c.JSON(
			http.StatusBadRequest,
			gin.H{
				"message": err.Error(),
			},
		)

		return
	}

	err =
		services.UpdateAppUser(
			uint(id64),
			&payload,
		)

	if err != nil {

		c.JSON(
			http.StatusInternalServerError,
			gin.H{
				"message": err.Error(),
			},
		)

		return
	}

	c.JSON(
		http.StatusOK,
		gin.H{
			"message": "User berhasil diupdate",
		},
	)
}

func DeleteAppUser(c *gin.Context) {

	idParam := c.Param("id")

	id64, err :=
		strconv.ParseUint(
			idParam,
			10,
			64,
		)

	if err != nil {

		c.JSON(
			http.StatusBadRequest,
			gin.H{
				"message": "ID tidak valid",
			},
		)

		return
	}

	err =
		services.DeleteAppUser(
			uint(id64),
		)

	if err != nil {

		c.JSON(
			http.StatusInternalServerError,
			gin.H{
				"message": err.Error(),
			},
		)

		return
	}

	c.JSON(
		http.StatusOK,
		gin.H{
			"message": "User berhasil dihapus",
		},
	)
}

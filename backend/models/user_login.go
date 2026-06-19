package models

type UserLogin struct {
	ID       int64  `gorm:"column:id;primaryKey" json:"id"`
	UserID   int64  `gorm:"column:userid" json:"userid"`
	Username string `gorm:"column:username" json:"username"`
	Password string `gorm:"column:password" json:"-"`
	Role     string `gorm:"column:role" json:"role"`
	Nama     string `gorm:"column:nama" json:"nama"`
}

func (UserLogin) TableName() string {
	return "user_login"
}

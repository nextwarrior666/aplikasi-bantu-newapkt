package models

import "time"

type AppUser struct {
	ID uint `json:"userid" gorm:"column:userid;primaryKey;autoIncrement"`

	Username     string `json:"username" gorm:"column:username"`
	EmployeeName string `json:"employeename" gorm:"column:employeename"`
	NIP          string `json:"nip" gorm:"column:nip"`
	Password     string `json:"password" gorm:"column:password"`

	Address string `json:"address" gorm:"column:address"`
	Phone   string `json:"phone" gorm:"column:phone"`
	Mobile  string `json:"mobile" gorm:"column:mobile"`
	Email   string `json:"email" gorm:"column:email"`

	PositionID int `json:"positionid" gorm:"column:positionid"`
	UnitID     int `json:"unitid" gorm:"column:unitid"`

	IsActive string `json:"isactive" gorm:"column:isactive"`
	IsLogin  string `json:"islogin" gorm:"column:islogin"`

	PasswordChangeDate time.Time `json:"passwordchangedate" gorm:"column:passwordchangedate"`

	CreateDate time.Time `json:"createdate" gorm:"column:createdate"`
	CreateBy   int       `json:"createby" gorm:"column:createby"`
	UpdateDate time.Time `json:"updatedate" gorm:"column:updatedate"`
	UpdateBy   int       `json:"updateby" gorm:"column:updateby"`
	PUKID      int       `json:"pukid" gorm:"column:pukid"`
	PUKAnswer  string    `json:"pukanswer" gorm:"column:pukanswer"`

	DefaultTab int    `json:"defaulttab" gorm:"column:defaulttab"`
	NoIMEI     string `json:"no_imei" gorm:"column:no_imei"`

	Domain  string `json:"domain" gorm:"column:domain"`
	Picture string `json:"picture" gorm:"column:picture"`

	Token string `json:"token" gorm:"column:token"`

	UnitTypeID int `json:"unittypeid" gorm:"column:unittypeid"`

	AuthToken   string `json:"auth_token" gorm:"column:auth_token"`
	IAMUsername string `json:"iam_username" gorm:"column:iam_username"`

	CSRFToken string `json:"csrf_token" gorm:"column:csrf_token"`

	ExpCSRF     time.Time `json:"exp_csrf" gorm:"column:exp_csrf"`
	WaktuLogin  time.Time `json:"waktu_login" gorm:"column:waktu_login"`
	WaktuLogout time.Time `json:"waktu_logout" gorm:"column:waktu_logout"`
}

func (AppUser) TableName() string {
	return "appuser"
}

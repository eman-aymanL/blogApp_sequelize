import { sequelize } from "../connection.js";
import { DataTypes } from "sequelize";

export const userModel =sequelize.define('users',
    {
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            allowNull:false,
            primaryKey:true
        },
        first_name:{
            type:DataTypes.STRING,
            allowNull:false,
            validate:{
                len:{ args:[3,20], msg:'Name Must be between 3 and 20 letters'},
                notEmpty:{ args:true, msg:'Name cannot be empty'},
            }
        },
        last_name:{
            type:DataTypes.STRING,
            allowNull:false,
             validate:{
                len:{ args:[3,20], msg:'Name Must be between 3 and 20 letters'},
                notEmpty:{ args:true, msg:'Name cannot be empty'},
            }
        },
        email:{
            type:DataTypes.STRING,
            allowNull:false,
            unique:true,
            validate:{
                isEmail: {
                    args:true,
                    msg:'Must be a valid email'
                },
                notNull: true
            },
            set(value){
                this.setDataValue('email',value.toLowerCase())
            }
        },
        password:{
            type:DataTypes.STRING,
            allowNull:false,
            validate:{
                notEmpty:{args:true,msg:'pass cannot be empty'},
                notNull:true
            }
        },
        gender:{
            type: DataTypes.ENUM('Male', 'Female'),
            defaultValue:'Male'
        },
        dob:{
            type:DataTypes.DATEONLY,
            validate:{isDate:true}
        },
        confirm_email:{
            type:DataTypes.BOOLEAN,
            defaultValue:false
        },
    },
    {
        timestamps:true,
        paranoid: true
    }
   
)
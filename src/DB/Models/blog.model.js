import { sequelize } from "../connection.js";
import { DataTypes } from "sequelize";
import { userModel } from './user.model.js';

export const blogModel = sequelize.define('blogs',
    {
        title:{
            type: DataTypes.STRING,
            allowNull:false,
            validate:{
                notNull:{args:true,msg:'please enter the title'},
                notEmpty:true,
                len:{args:[3,200],msg:'Tilte must be from 3 to 200 characters long'}
            }
        },
        content:{
            type:DataTypes.TEXT,
            allowNull:false,
            validate:{
                notNull:{args:true,msg:'please enter the content'},
                notEmpty:true,
                len:{args:[3,3000],msg:'Content must be from 3 to 3000 characters long'}
            }
        },
        userid: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
    },
    
    {
    timestamps:true,
    paranoid:true
})

userModel.hasMany(blogModel,{
    foreignKey:'userid'
} )

blogModel.belongsTo(userModel, {
    foreignKey: 'userid'
});
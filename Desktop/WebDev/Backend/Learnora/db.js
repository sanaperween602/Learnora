// const {schema , default: mongoose}=require("mongoose")
const mongoose=require("mongoose");

const Schema=mongoose.Schema;
const ObjectId=mongoose.Types.ObjectId;

const userschema=new Schema({
email:{type: String ,unique :true},
password:String,
firstname:String,
lastname:String
});
const adminschema=new Schema({
email:{type: String ,unique :true},
password:String,
firstname:String,
lastname:String
});
const courseschema= new Schema({
 title:String,
 description:String,
 price:Number,
 imageUrl:String,
 creatorId:ObjectId
});
const purchesschema= new Schema({
userId:ObjectId,
courseId:ObjectId
})
const userModel=mongoose.model("user",userschema);
const adminModel=mongoose.model("admin",adminschema);
const courseModel=mongoose.model("course",courseschema);
const purchesModel=mongoose.model("purches",purchesschema);


module.exports={
    userModel,
    adminModel,
    courseModel,
    purchesModel
}
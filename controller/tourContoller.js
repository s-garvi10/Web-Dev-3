const tourModel=require('../model/tourModel');
//get all tours
const getAllTours=(res,req)=>{
    const tours=tourModel.getAll();
    res.json(tour);
};
module.exports={
    getAllTours
};
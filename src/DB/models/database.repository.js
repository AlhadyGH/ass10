export const findOne = async ({
    model,
    filter = {},
    select = "",
    options = {}
})=>{
    const doc =model.findOne(filter);
    if(select.length) doc.select(select);
    if(options.populate) doc.populate(options.populate);
    if(options.lean) doc.lean();
    return await doc.exec();
}
export const createOne = async ({ model, data } = {}) => {
    const doc = new model(data);
    await doc.save();
    return doc;
};

 export const findByuID= async ({
    model,
    id,
    select = "",
    options = {}

})=>{
    const doc =model.findById(id);
    if(select.length) doc.select(select);
    if(options.populate) doc.populate(options.populate);
    if(options.lean) doc.lean();
    return await doc.exec();
}
export const insertMany = async ({
    model,
    data
,}={}) => {return await model.insertMany(data)};
export const updateOne = async ({
    model,
    filter = {},
    update = {},
    options = {new:true}
})=>{
    const doc =model.updateOne(filter,{...update,$inc:{__v:1}},options);
    return await doc.exec();
}   
    

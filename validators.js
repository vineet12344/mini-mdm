const REQUIRED_KEYS = ["name","os"]


function validateDevice(body){


    if( typeof body !== "object"|| body === null || Array.isArray(body)){
        return "request body must be a JSON object"
    }

    const missing = REQUIRED_KEYS.filter(key => !(key in body));
    
    if(missing.length){
        return "Invalid Keys"
    }

    if(typeof body.name !== "string"){
        return "Invalid Device name,must be a string"
    }

    if(body.name.trim() === ""){
        return "name must not be empty"
    }

    if(!(["android","ios"].includes(body.os))){
        return "os must be either android or ios"
    }

    return null
}

function validateDeviceOnline(body){
    
    if(typeof body !== "object" || body === null || Array.isArray(body)){
        return {"statusCode": 400,"error": "Body must be type object"}
    }

    if(typeof body.online !== "boolean"){
        return {"statusCode": 400,"error": "online must be a boolean value"}
    }

    return null
    
}


module.exports = {validateDevice,validateDeviceOnline}
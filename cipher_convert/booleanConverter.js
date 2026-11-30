function convertBoolean(s, type, start, isVec=false){
    let result = '';
    let message = '';
    if(isVec){
        for(let i = 0; i < s.length; i++){
            for(let j = 0; j < s[i].length; j++){
                for(let k = 0; k < s[i][j].length; k++){
                    let tmp = decodeCaesar(s[i][j][k], rot);
                    s[i][j][k] = tmp.result;
                    if(message == '') message += tmp.message;
                }   
            }
        }
        return new ConverterResult(s, message);
    }else{
        if(start == "BE"){
            if(s.length)
        }
    }
}

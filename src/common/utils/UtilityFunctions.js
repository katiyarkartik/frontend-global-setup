export const ellipseString=(string,characters)=>{
if(!string || string===null || string===undefined){
    return '';
}
else{
    if(string?.length>characters){
        return string?.substring(0,characters-3) + '...'
    }
    else{
        return string
    }
}
}
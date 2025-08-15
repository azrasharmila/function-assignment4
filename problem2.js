//problem-2

function  onlyCharacter(str) {

    if(typeof str !== 'string'){
        return 'Invalid'
    }

    let characters = str.replace(/\s+/g, "");
    let result = characters.toUpperCase();

    return result;
}
//console.log(onlyCharacter(" ha ck m e 1 @ru.c  n  "));
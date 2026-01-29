const variable_1 = 10;
const variable_2 = "10";
console.log("khi nao so sanh voi ==:", variable_1==variable_2);
console.log("khi nao so sanh voi ===:", variable_1===variable_2);
console.log("khi nao so sanh voi ==!:", variable_1==!variable_2);
//cau lenh dieu kien 
//1. NEU CO 1 DIEU KIEN 
const myAge =17;
if (myAge>=18){
console.log("du tuoi lai xe!");
}else{
    console.log("chua du tuoi lai xe!");

}
// tren 2 dieu kien 
//if (){
//} else if (){
//}else{
    //}
    //Khi nao dung cau lenh switch - case
    // cau lenh switch-case
    const day = 8;
    switch(day)   {
        case 2:
            console.log("thu 2");
            break
                 case 3:
            console.log("thu 3");
            break
                 case 4:
            console.log("thu 4");
            break
                 case 5:
            console.log("thu 2");
            break
                 case 6:
            console.log("thu 2");
            break
            default:
                console.log("nhap ngu a");
            break;

    }
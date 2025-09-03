async function sliderFetch(){
    let res=await fetch('http://localhost:4010/slider');
    let data= await res.json();

    console.log(data);
}
sliderFetch();
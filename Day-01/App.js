// ! So now let demystify what are the 3 arguments React.createElement take to crete an Elelment--> 1st is the Element we want to create--> h1, 2nd is to assign an attribute to that h1 FOR EXAMPLE--> we want to give an id to the heading--> header, 3rd one is for what we want to write inside the h1---> Hello World from React

const heading = React.createElement(
  "h1",
  { id: "header" },
  "Hello World from React"
);

//console.log(heading); //We will get an JS Object and what is this Object it nothing but an React Element

//! Now let see how React create nested Elements behind the Scene same as like-->
// <div>
//   <div>
//     <h1>Hey I am a H1 Tag</h1>
//     <h2>Hey I am a H2 Tag</h2>
//   </div>
// </div >

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Hey I am a H1 Tag"),
    React.createElement("h2", {}, "Hey I am a H2 Tag"),
  ])
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);

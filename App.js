/**
 * <div id = "parent">
 *    <div id = "child">
 *       <h1>"Hey i am h1 tag"</h1>
 *          </div>
 *       </div>
 * // it is a nested DOM creation 
 * 
 * lets make it with the help help of react
  
 * 
 */


const parent = React.createElement(
    "div", 
    {id: "parent"},
    React.createElement(
        "div",
        {id:"child"},
        [React.createElement("h1",
            {},"Hey I am h1 tag!"
        ),React.createElement("h2",
            {},"Hey I am h2 tag!"
        )]
    )
);
console.log(parent)









const heading = React.createElement("h1", 
    { id: "heading", xyz: "abc"} ,
     "Hey this is my first React Code!");
    // creating from reactDOM
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
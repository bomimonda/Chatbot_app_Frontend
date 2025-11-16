import { useState, useCallback, useMemo } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import axios from "axios";
import "./App.css";
import Textchat from "./Textchat";
import Head from "./Head";
import History from "./History";
import { toast } from "react-toastify";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { coldarkDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useEffect } from "react";
// import {Prism as Syntext}
import { LuClipboard } from "react-icons/lu";
import Typewriter from "typewriter-effect";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useDispatch, useSelector } from "react-redux";
import { Get1 } from "./Redux";
import { dark } from "./Redux";
// import { Markdown } from "react-markdown";
import Markdown from "react-markdown";

const CodeBlock = ({ inline, className, children }) => {
  const [copied, setCopied] = useState(false);
  const language = className?.replace("language-", "") || "text";

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(String(children));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [children]);

  if (inline) {
    return <code className="bg-gray-100 px-1 rounded">{children}</code>;
  }

  return (
    <div className="relative my-2">
      <button
        onClick={handleCopy}
        className="absolute right-2 top-2 text-xs bg-gray-700 text-white px-2 py-1 rounded opacity-80 hover:opacity-100"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
      <SyntaxHighlighter
        language={language}
        style={coldarkDark}
        customStyle={{ margin: 0, padding: "1rem", fontSize: "0.875rem" }}
      >
        {String(children).trim()}
      </SyntaxHighlighter>
    </div>
  );
};

export const MarkdownRenderer = ({ content, loadingText = "Loading..." }) => (
  <div className="max-w-3xl w-full">
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ code: CodeBlock }}>
      {content || loadingText}
    </ReactMarkdown>
  </div>
);

// const MarkdownWithCode = ({ content }) => {
//   return (
//     <ReactMarkdown
//       remarkPlugins={[remarkGfm]}
//       components={{
//         code({ node, inline, className, children, ...props }) {
//           const match = /language-(\w+)/.exec(className || '');
//           return !inline && match ? (
//             <SyntaxHighlighter
//               style={coldarkDark}
//               language={match[1]}
//               PreTag="div"
//               {...props}
//             >
//               {String(children).replace(/\n$/, '')}
//             </SyntaxHighlighter>
//           ) : (
//             <code className={className} {...props}>
//               {children}
//             </code>
//           );
//         }
//       }}
//     >
//       {content}
//     </ReactMarkdown>
//   );
// };

function App() {
  // let [light, setlight] = useState(false);

  let dispatch = useDispatch();
  let data2 = useSelector((state) => {
    return state.AI.Data1;
  });

  let light = useSelector((state) => {
    return state.AI.light;
  });
  console.log("data2");

  console.log(data2);

  // const mongoDBText = "Making an API call in JavaScript can be done using the built-in `fetch` API or libraries like Axios. Below are examples of how to use both methods in a function to make an API call.\n\n### Using `fetch`\n\nHere's a simple example of making a GET request using the `fetch` API:\n\n```javascript\n// Function to fetch data from an API\nasync function fetchData(url) {\n    try {\n        const response = await fetch(url);\n\n        // Check if the response is ok (status in the range 200-299)\n        if (!response.ok) {\n            throw new Error(`HTTP error! Status: ${response.status}`);\n        }\n\n        const data = await response.json(); // Parse JSON data\n        console.log(data); // Do something with the data\n        return data; // Return the data if needed\n    } catch (error) {\n        console.error('Error fetching data:', error);\n    }\n}\n\n// Example usage\nconst apiUrl = 'https://api.example.com/data';\nfetchData(apiUrl);\n```\n\n### Using Axios\n\nIf you prefer using Axios, first you need to include it in your project. If you're using npm, you can install it with:\n\n```bash\nnpm install axios\n```\n\nHere's how you can make a similar API call using Axios:\n\n```javascript\n// Import Axios (if using modules)\nimport axios from 'axios';\n\n// Function to fetch data from an API using Axios\nasync function fetchData(url) {\n    try {\n        const response = await axios.get(url);\n        console.log(response.data); // Do something with the data\n        return response.data; // Return the data if needed\n    } catch (error) {\n        console.error('Error fetching data:', error);\n    }\n}\n\n// Example usage\nconst apiUrl = 'https://api.example.com/data';\nfetchData(apiUrl);\n```\n\n### Important Notes:\n- **Asynchronous Calls**: Both examples use `async/await`, which allows you to handle asynchronous operations more easily.\n- **Error Handling**: Always include error handling to catch any issues during the API call.\n- **CORS**: Be aware of Cross-Origin Resource Sharing (CORS) when making requests to a server from a different domain.\n- **API Key**: If your API requires authentication, you may need to include headers with your request, such as an API key.\n\n### Example of Including Headers\n\nIf you need to include headers (for example, to provide an API key), you can do it like this with `fetch`:\n\n```javascript\nasync function fetchData(url) {\n    try {\n        const response = await fetch(url, {\n            method: 'GET',\n            headers: {\n                'Authorization': 'Bearer YOUR_API_KEY',\n                'Content-Type': 'application/json',\n            }\n        });\n\n        if (!response.ok) {\n            throw new Error(`HTTP error! Status: ${response.status}`);\n        }\n\n        const data = await response.json();\n        console.log(data);\n        return data;\n    } catch (error) {\n        console.error('Error fetching data:', error);\n    }\n}\n```\n\nAnd with Axios:\n\n```javascript\nasync function fetchData(url) {\n    try {\n        const response = await axios.get(url, {\n            headers: {\n                'Authorization': 'Bearer YOUR_API_KEY',\n                'Content-Type': 'application/json',\n            }\n        });\n        console.log(response.data);\n        return response.data;\n    } catch (error) {\n        console.error('Error fetching data:', error);\n    }\n}\n```\n\nThis should give you a solid foundation to make API calls in JavaScript!";

  const mongoDBText =
    '### What is HTML?\n\n**HTML**, or **HyperText Markup Language**, is the standard markup language used to create and design web pages and web applications. It provides the basic structure for web content and is often used in conjunction with CSS (Cascading Style Sheets) and JavaScript to create fully functional websites.\n\n### History of HTML\n\nHTML was first developed by Tim Berners-Lee in 1991 as a means to share documents over the internet. Over the years, HTML has evolved through various versions, with significant updates that have introduced new features and elements. The most notable versions include:\n\n- **HTML 2.0** (1995): The first formal specification.\n- **HTML 4.01** (1999): Introduced features like better support for multimedia and forms.\n- **XHTML 1.0** (2000): A reformulation of HTML as an XML application.\n- **HTML5** (2014): The latest standard, which introduced semantic elements, native support for audio and video, and APIs for web applications.\n\n### Structure of an HTML Document\n\nAn HTML document is structured in a hierarchical format and typically consists of several key components:\n\n1. **Doctype Declaration**: This informs the browser about the version of HTML the page is written in. For HTML5, it looks like this:\n   ```html\n   <!DOCTYPE html>\n   ```\n\n2. **HTML Element**: The root element that wraps all the content of the HTML document.\n   ```html\n   <html lang="en">\n   </html>\n   ```\n\n3. **Head Section**: Contains meta-information about the document, such as its title, character set, styles, and scripts.\n   ```html\n   <head>\n       <meta charset="UTF-8">\n       <meta name="viewport" content="width=device-width, initial-scale=1.0">\n       <title>Document Title</title>\n   </head>\n   ```\n\n4. **Body Section**: Contains the actual content that is displayed on the web page, including text, images, links, and other media.\n   ```html\n   <body>\n       <h1>Hello, World!</h1>\n       <p>This is a paragraph.</p>\n   </body>\n   ```\n\n### Common HTML Elements\n\nHTML consists of various elements that serve different purposes. Here are some of the most common elements:\n\n- **Headings**: Defined by `<h1>` to `<h6>` tags, with `<h1>` being the most important.\n- **Paragraph**: The `<p>` tag is used to define blocks of text.\n- **Links**: The `<a>` tag is used to create hyperlinks.\n  ```html\n  <a href="https://www.example.com">Visit Example</a>\n  ```\n- **Images**: The `<img>` tag is used to embed images.\n  ```html\n  <img src="image.jpg" alt="Description of image">\n  ```\n- **Lists**: Ordered (`<ol>`) and unordered (`<ul>`) lists are created using list items (`<li>`).\n  ```html\n  <ul>\n      <li>Item 1</li>\n      <li>Item 2</li>\n  </ul>\n  ```\n- **Tables**: Tables are defined using the `<table>` element, with rows (`<tr>`) and cells (`<td>`).\n  ```html\n  <table>\n      <tr>\n          <th>Header 1</th>\n          <th>Header 2</th>\n      </tr>\n      <tr>\n          <td>Data 1</td>\n          <td>Data 2</td>\n      </tr>\n  </table>\n  ```\n\n### Semantic HTML\n\nSemantic HTML involves using HTML elements that convey meaning about the content contained within them. This practice enhances accessibility and improves SEO (Search Engine Optimization). Some semantic elements include:\n\n- `<header>`: Represents introductory content for a document or section.\n- `<nav>`: Defines a set of navigation links.\n- `<article>`: Represents a self-contained piece of content.\n- `<section>`: Represents a thematic grouping of content.\n- `<footer>`: Contains footer information for a document or section.\n\n### Attributes\n\nHTML elements can have attributes that provide additional information or functionality. Attributes are specified in the opening tag and come in name/value pairs:\n\n```html\n<a href="https://www.example.com" target="_blank">Visit Example</a>\n```\n\nIn this example, `href` and `target` are attributes of the `<a>` tag.\n\n### Forms and Input\n\nHTML provides a variety of elements for creating forms that allow users to submit data. Common form elements include:\n\n- `<form>`: The container for all form elements.\n- `<input>`: Represents various types of input fields (text, radio, checkbox, etc.).\n- `<textarea>`: A multi-line text input.\n- `<button>`: A clickable button.\n- `<select>`: A drop-down list.\n\nExample of a simple form:\n\n```html\n<form action="/submit" method="POST">\n    <label for="name">Name:</label>\n    <input type="text" id="name" name="name">\n    <input type="submit" value="Submit">\n</form>\n```\n\n### Accessibility\n\nCreating accessible HTML is essential for ensuring that all users, including those with disabilities, can interact with web content. Key practices include:\n\n- Using descriptive `alt` attributes for images.\n- Ensuring that form elements are properly labeled.\n- Using semantic HTML to provide context and structure.\n\n### Conclusion\n\nHTML is the backbone of web development. Understanding its structure, elements, and best practices is crucial for creating effective web pages. With the evolution of HTML, especially with HTML5, developers have access to powerful features that enhance the user experience and facilitate the development of rich web applications. As web technologies continue to advance, HTML will remain an essential skill for anyone involved in web development.';
  let [length22, setlength22] = useState(false);
  let [data, setdata] = useState([]);
  let [loading, setloading] = useState(false);

  // let b=mongoDBText.split("##")
  // console.log(b);
  // setdata(b)

  function copy(a) {
    // alert("text copy")
    toast.success("text copy");
    console.log(navigator.clipboard.writeText(a));
  }

  useEffect(() => {
    dispatch(Get1());

    return () => {};
  }, []);

  // let c=data.map((val,ind)=>{
  //   return check(val)
  // })

  // let [copied, setCopied] = useState();

  //  {/* <p className="mb-[20px] mt-[15px] cursor-pointer w-[45rem] underline-offset-[12px]   underline    text-[20px]">{val.split("\n\n")[0].replace("#"," ")} </p>

  //                 <p    className="w-[45rem] mt-[0px] ">{

  //                 val.replace("###",'').replace("#","").replace(/\*\*(.*?)\*\*/g, '$1\n')}</p> */}
  //                 </>)

  return (
    <>
      <div className="main h-[100vh]  overflow-hidden w-[100%] flex bg-[#140B1E]">
        <div
          className={`side1 h-[100%] w-[25%] border-[1px] border-r-0 border-[#261339] ${
            light == false ? "bg-[#140B1E]" : "bg-white"
          }`}
        >
          <History />
        </div>

        <div
          className={`text side1 m-auto flex flex-col i items-center h-[100%] w-[75%] border-t-[1px] border-[#261339] ${
            light == false ? "bg-[#140B1E]" : "bg-white"
          } `}
        >
          <div
            className={`content h-[100%] relative w-[100%]  overflow-y-scroll  no-scrollbar   border-[1px]  ${
              light == false ? "bg-[#140B1E]" : "bg-white"
            } border-[#261339] `}
          >
            <Head />
            {data2.length > 0 ? (
              <>
                <div className="box">
                  {data2
                    .slice()
                    .reverse()
                    .map((val, ind) => {
                      // console.log("inside");

                      // console.log(val);

                      return (
                      <>
  {/* User Message Bubble - LEFT */}
  <div
    className={`relative max-w-[90%] m-auto my-[30px] sm:max-w-[70%] md:max-w-[60%] 
      ${light == false ? "bg-[#BF83FC]" : "bg-black"} 
      text-white bg-opacity-20 
      self-start rounded-xl px-4 py-3 m-2`}
  >
    <p className="text-sm sm:text-base text-justify break-words">
      {val.user}
    </p>
  </div>

  {/* AI Reply Bubble - RIGHT */}
  <div
    className={`relative max-w-[90%]  m-auto sm:max-w-[70%] md:max-w-[60%] 
      ${light == false ? "bg-[#261339] " : "bg-black"} 
      text-white bg-opacity-20 
      self-end rounded-xl px-4 py-3 m-2`}
  >
    <div className="text-sm sm:text-base break-words">
      <MarkdownRenderer content={val.AI} />
    </div>
  </div>
</>


                      );
                    })}
                </div>
              </>
            ) : (
              "loading"
            )}
          </div>
          <Textchat />
        </div>
      </div>
    </>
  );
}

export default App;
//  <ReactMarkdown

//                   remarkPlugins={[remarkGfm]}

//                   components={{
//                     code({ inline, className, children, ...props }) {
//                       const match = /language-(\w+)/.exec(className || "");
//                       return !inline && match ? (
//                         <div className=" relative group  text-[25px]">
//                           <button
//                             className="absolute right-2 top-2 bg-gray-700 text-white  text-[12px] px-2 py-1 rounded hover:bg-gray-600"
//                             onClick={() => {
//                               navigator.clipboard.writeText(String(children));
//                               setCopied(true);
//                               setTimeout(() => setCopied(false), 1500);
//                             }}
//                           >
//                             {copied ? "Copied!" : "Copy"}
//                           </button>
//                           <SyntaxHighlighter
//                             style={coldarkDark}
//                             language={match[1]}
//                             PreTag="div"
//                             className="text-[14px]"
//                           >
//                             {String(children).replace(/\n$/, "")}
//                           </SyntaxHighlighter>
//                         </div>
//                       ) : (
//                         <code className="bg-gray-800 px-1 py-0.5 rounded text-sm">
//                           {children}
//                         </code>
//                       );
//                     },
//                   }}
//                 >
//                   {/* {console.log(val.AI) } */}
//                   {val.AI !== "" ? val.AI : "LOADING..."}
//                 </ReactMarkdown>

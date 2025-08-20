
import ReactMarkdown from "react-markdown";

const MarkdownRenderer = ({ markdownContent }:{markdownContent:string}) => (

    <ReactMarkdown>{markdownContent}</ReactMarkdown>
  
);

export default MarkdownRenderer;
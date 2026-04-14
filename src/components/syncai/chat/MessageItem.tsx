// components/chat/MessageItem.tsx
import React, { useRef, useEffect } from "react";
import { formatTime } from "@/utils/chatUtils";
import { Message } from "@/hooks/useChatWebSocket";
import DOMPurify from "dompurify";
import ScrollableFade from "./ScrollableFade";
import parse, {
  domToReact,
  HTMLReactParserOptions,
  Element,
} from "html-react-parser";
import linkifyHtml from "linkify-html";

interface MessageItemProps {
  message: Message;
  onInView?: (messageId: string) => void;
}

const MessageItem: React.FC<MessageItemProps> = ({ message, onInView }) => {
  const messageRef = useRef<HTMLDivElement>(null);

  // Observer to detect when message comes into view
  useEffect(() => {
    if (
      !messageRef.current ||
      !onInView ||
      message.sender !== "ai" ||
      message.read_status
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onInView(message.id);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(messageRef.current);

    return () => {
      observer.disconnect();
    };
  }, [message.id, message.sender, message.read_status, onInView]);

  return (
    <div
      ref={messageRef}
      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"
        }`}
      data-testid={`message-${message.id}`}
      data-message-id={message.id}
    >
      <div
        className={`${message.sender === "user"
          ? "max-w-[75%] md:max-w-[65%] rounded-2xl rounded-tr-sm px-5 py-2.5 shadow-sm bg-emerald-600 border border-emerald-700 text-white"
          : "max-w-[85%] md:max-w-[80%] rounded-2xl rounded-tl-sm px-5 py-3.5 shadow-sm backdrop-blur-md bg-white/80 border border-slate-100/50 text-slate-800"
          }`}
      >
        {message.sender === "user" ? (
          <div className="text-[15px] font-medium leading-relaxed tracking-tight whitespace-pre-line break-words overflow-auto max-h-96">
            {message.content}
          </div>
        ) : (
          (() => {
            // Heuristic: treat as HTML if contains a tag
            const isHtml = /<[a-z][\s\S]*>/i.test(message.content);
            if (isHtml) {
              // Auto-link plain URLs
              const linkified = linkifyHtml(message.content, {
                defaultProtocol: "https",
                target: {
                  url: "_blank",
                },
                rel: "noopener noreferrer",
                className: null, // we'll add classes in the parser
              });
              // Sanitize after linkifying
              const clean = DOMPurify.sanitize(linkified, {
                ADD_ATTR: ["target", "rel", "style"],
                ADD_TAGS: ["span"],
                FORBID_TAGS: ["script", "iframe", "object"],
              });
              // Beautify: map <div> to <p>, add classes to tags
              const options: HTMLReactParserOptions = {
                replace: (domNode) => {
                  if (domNode.type === "tag") {
                    const el = domNode as Element;
                    // Convert <div> to <p> for better prose styling
                    if (el.name === "div") {
                      return (
                        <p className="mb-4">
                          {domToReact(el.children as any, options)}
                        </p>
                      );
                    }
                    // Add underline and color to links
                    if (el.name === "a" && el.attribs.href) {
                      let href = el.attribs.href;
                      // Only prefix if NOT absolute (http, https, //, mailto:, etc.)
                      const isAbsolute =
                        /^(https?:)?\/\//.test(href) ||
                        href.startsWith("mailto:") ||
                        href.startsWith("tel:");
                      if (!isAbsolute) {
                        href = `https://piazza.com${href}`;
                      }
                      // Always add highlight classes, merging with any existing class
                      const highlightClass =
                        "underline text-emerald-600 hover:text-emerald-800 font-semibold";
                      const mergedClass = el.attribs.class
                        ? `${el.attribs.class} ${highlightClass}`
                        : highlightClass;
                      return (
                        <a
                          {...el.attribs}
                          href={href}
                          className={mergedClass}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ textDecorationThickness: "2px" }}
                        >
                          {domToReact(el.children as any, options)}
                        </a>
                      );
                    }
                    // Add spacing to lists
                    if (el.name === "ul") {
                      return (
                        <ul className="list-disc ml-6 mb-4 space-y-1.5 marker:text-emerald-500/50">
                          {domToReact(el.children as any, options)}
                        </ul>
                      );
                    }
                    if (el.name === "ol") {
                      return (
                        <ol className="list-decimal ml-6 mb-4 space-y-1.5 marker:text-emerald-500/70 marker:font-bold">
                          {domToReact(el.children as any, options)}
                        </ol>
                      );
                    }
                    if (el.name === "li") {
                      return (
                        <li className="pl-1 leading-relaxed">
                          {domToReact(el.children as any, options)}
                        </li>
                      );
                    }
                    // Add spacing to paragraphs
                    if (el.name === "p") {
                      return (
                        <p className="mb-4 last:mb-0">
                          {domToReact(el.children as any, options)}
                        </p>
                      );
                    }
                    // Add style to blockquotes
                    if (el.name === "blockquote") {
                      return (
                        <blockquote className="border-l-2 border-emerald-500/30 pl-5 py-1.5 my-4 italic text-slate-500 bg-emerald-50/30 rounded-r-xl leading-relaxed">
                          {domToReact(el.children as any, options)}
                        </blockquote>
                      );
                    }
                  }
                },
              };
              return (
                <ScrollableFade maxHeight="24rem">
                  <div className="text-[15px] font-medium leading-relaxed tracking-[-0.01em] text-slate-700 max-w-none break-words">
                    {parse(clean, options)}
                  </div>
                </ScrollableFade>
              );
            } else {
              return (
                <div className="text-[15px] font-medium leading-relaxed tracking-[-0.01em] text-slate-700 whitespace-pre-line break-words overflow-auto max-h-96">
                  {message.content}
                </div>
              );
            }
          })()
        )}
        <div
          className={`text-[9px] mt-1 font-bold tracking-widest uppercase ${message.sender === "user" ? "text-right text-emerald-100/70" : "text-left text-slate-400 pl-1"
            }`}
        >
          {formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  );
};

export default MessageItem;

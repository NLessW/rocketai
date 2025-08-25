// components/Dialogue.js
export default function Dialogue({ text, image }) {
    return (
        <div className="relative w-full max-w-sm mx-auto">
            {/* 말풍선 이미지 */}
            <img src={image} alt="dialogue" className="w-full h-auto" />

            {/* 텍스트 */}
            <p
                className="absolute top-1/2 left-1/2 w-[70%]
                           transform -translate-x-1/2 -translate-y-1/2 
                           text-center text-sm leading-relaxed
                           break-words whitespace-pre-line
                           z-10 text-black">
                {text}
            </p>
        </div>
    );
}

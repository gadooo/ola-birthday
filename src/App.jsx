import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const heartsCount = 30;

const generateHearts = () => {
  let hearts = [];
  for (let i = 0; i < heartsCount; i++) {
    const style = {
      left: Math.random() * 100 + "vw",
      top: Math.random() * 100 + "vh",
      animationDuration: 3 + Math.random() * 3 + "s",
      animationDelay: Math.random() * 5 + "s",
      fontSize: 20 + Math.random() * 20 + "px",
      position: "fixed",
      color: "#ff6b81",
      userSelect: "none",
      pointerEvents: "none",
      zIndex: 0,
      animationName: "floatHeart",
      animationTimingFunction: "ease-in-out",
      animationIterationCount: "infinite",
      animationDirection: "alternate",
    };
    hearts.push(
      <div key={i} style={style} className="heart">
        ❤️
      </div>
    );
  }
  return hearts;
};

export default function AlaCard() {
  const [show, setShow] = useState(false);

  const romanticText = `كل سنة وإنتِ طيبة،  
وكل سنة إنتِ حبيبتي وقلبي وروحي ونبض،  
إن شاء الله كل أحلامك وأمانيك تتحقق يا رب.  

عايزك تعرفي إني دايمًا سند وضهر ليك،  
وكل ما تحتاجيني أنا قاعد جنبك.  

وعايزك تعرفي برضو إنك بالجد أحلى حاجة حصلت في حياتي،  
وإنك بالجد العوض الجميل من ربنا.  

أنا عايزك تكوني أحسن نسخة منك في السنة الجديدة،  
وتكوني مركزة على أهدافك، ما تهتمي لي أي حاجة،  
أنا دايمًا سند وضهر ليك بقلبي، بتّي. ❤️`;

  return (
    <>
      <style>{`
        @keyframes floatHeart {
          0% { transform: translateY(0) translateX(0) rotate(0deg);}
          50% { transform: translateY(-20px) translateX(10px) rotate(15deg);}
          100% { transform: translateY(0) translateX(0) rotate(0deg);}
        }
        .heart {
          user-select: none;
        }
      `}</style>

      {generateHearts()}

      <div className="d-flex justify-content-center align-items-center vh-100 position-relative">
        <button
          className="btn btn-danger btn-lg shadow-lg"
          onClick={() => setShow(true)}
          style={{ zIndex: 10 }}
        >
          معايدة
        </button>
      </div>

      {show && (
        <div
          className="modal d-block"
          tabIndex="-1"
          role="dialog"
          onClick={() => setShow(false)}
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            role="document"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content rounded-4 shadow">
              <div className="modal-header border-0">
                <h5 className="modal-title text-danger">
                  "تتهنى بيك كل السنين العاشك "
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShow(false)}
                ></button>
              </div>
              <div
                className="modal-body fs-5"
                style={{ whiteSpace: "pre-line" }}
              >
                {romanticText}
              </div>
              <div className="modal-footer border-0">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShow(false)}
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

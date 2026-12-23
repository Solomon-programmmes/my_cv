import testImage from "../../assets/images/testImage.png";

const HighlightBox = ({ width, angle }) => {
  return (
    <div className={`stamp`} style={{ width: `${width}px`, rotate: `${angle}deg` }}>
      <img src={testImage} alt="" />
    </div>
  );
};

export default HighlightBox;

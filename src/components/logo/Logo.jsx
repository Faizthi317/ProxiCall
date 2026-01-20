import logoPraxiCall from '../../assets/logoPraxiCall.png';

const Logo = ({ size = 28 }) => {
  return (
    <img
      src={logoPraxiCall}
      alt="Logo PraxiCall"
      width={size}
      height={size}
      className="logoMark"
    />
  );
}

export default Logo
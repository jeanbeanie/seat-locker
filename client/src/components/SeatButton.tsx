import type {UiStatus,SeatId} from './SeatMap';

type SeatButtonProps = {
  seat:SeatId;
  isSelected:boolean;
  status:UiStatus;
  onSelect: (arg0:SeatId)=>void;
}

export default function SeatButton(props:SeatButtonProps) {
  const {seat, isSelected, status, onSelect} = props; 

  return(
    <button 
      disabled={status === 'success'}
      onClick={() => onSelect(seat)}
      style={{
        padding: '12px',
        backgroundColor: isSelected 
          ? (status === 'error' ? 'red' : 'green') 
          : '#ccc',
        color: isSelected ? '#fff' : '#000',
        cursor: 'pointer'
      }}
    >
      {seat}
    </button>
  );
}

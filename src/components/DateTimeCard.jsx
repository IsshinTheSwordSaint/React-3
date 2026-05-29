import {React} from 'React';

const DateTimeCard = ({dateTime}) => {
    const day = new Date().getDay();
    const week = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];

    return (
        <>
            <h2>{dateTime.toLocaleDateString()}, {week[day]}</h2>
            <p>{dateTime.toLocaleTimeString()}</p>
        </>
    );
}
export default DateTimeCard;
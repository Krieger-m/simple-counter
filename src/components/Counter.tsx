interface CounterProps {
    countValue?: number;
}

const Counter = ({ countValue = 0 }: CounterProps ) => {
    return (
        <section data-test='counter-section'>
            <p>
                Click to increment
            </p>
            <div>
                {countValue}
            </div>
            <button>count</button>
            
        </section>
    );
}

export default Counter;
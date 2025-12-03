export default function WaveDivider({ color = 'white', flip = false }) {
    const transform = flip ? 'rotate(180deg)' : 'none';

    return (
        <div className="wave-divider" style={{ transform }}>
            <svg
                viewBox="0 0 1440 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                preserveAspectRatio="none"
            >
                <path
                    d="M0 0C240 40 480 60 720 60C960 60 1200 40 1440 0V120H0V0Z"
                    fill={color}
                />
            </svg>
        </div>
    );
}

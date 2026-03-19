
export default function Coder({ coder }) {
    return (
        <div>
            <h2>{coder.name}</h2>
            <p>Favorite Language: {coder.language}</p>
        </div>
    )
}
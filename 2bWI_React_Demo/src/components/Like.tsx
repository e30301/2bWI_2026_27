import React from "react";

type Props = {
    name: string;
    subject1: string;
    subject2: string;
    subject3: string;
};

export default function Like({ name, subject1, subject2, subject3 }: Props) {
    const [likes, setLike] = React.useState(0);

    React.useEffect(() => {
        if (likes !== 0) {
            console.log("eeeee")
            if (likes % 5 == 0) {
                alert({likes});
            }
        }
    }, [likes]);

    return (
        <div>
            <div>Name: {name}</div>
            <div>
                <ul>
                    <li>{subject1}</li>
                    <li>{subject2}</li>
                    <li>{subject3}</li>
                </ul>
            </div>
            <button
                onClick={() => {
                    setLike(likes + 1);
                }}
            >
                like {likes}
            </button>
        </div>
    );
}

import { courseEntries } from '../Configs/Entries';

export default function CourseList() {
    return (
        <>
            {courseEntries.map((entry) => (
                <div key={entry.id}>
                    <a className="text-decoration-none" target="_blank" rel="noopener noreferrer" href={entry.url}>
                        <div className="hover p-3 rounded-3 d-flex gap-4">
                            <div>
                                <h5>{entry.title}</h5>
                                {entry.description}
                            </div>
                        </div>
                    </a>
                    <hr />
                </div>
            ))}
        </>
    )
}
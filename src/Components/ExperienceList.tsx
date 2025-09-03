import { experienceEntries } from "../Configs/Entries";

export default function ProjectList() {
    return (
        <>
            {experienceEntries.map((entry) => (
                <div key={entry.id} >
                    <a className="text-decoration-none" target="_blank" rel="noopener noreferrer" href={entry.url}>
                        <div className="p-3 rounded-3 d-flex gap-4">
                            <div className="d-flex experience-entry-row gap-3">
                                <div>
                                    <h4 className="fw-bold text-primary">{entry.title}</h4>
                                    <h6>{entry.subtitle}</h6>
                                </div>
                                {entry.description}
                            </div>
                        </div>
                    </a>
                    <hr />
                </div>
            ))}
        </>
    );
}

import { useSignalState } from "nun-signals";
import ScreenStore from "../Signals/ScreenStore";
import { projectEntries } from "../Configs/Entries";

export default function ProjectList() {
  const screenWidth = useSignalState(ScreenStore().getWidth());

  return (
    <>
        {projectEntries.map((entry) => (
            <div key={entry.id}>
                <a
                    className="text-decoration-none"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={entry.url}
                >
                    <div className="hover p-3 rounded-3 d-flex gap-4 align-items-start">
                    {screenWidth > 1250 && (
                        <img src={entry.image} style={{ width: "100%", maxWidth: 350, height: "auto" }} />
                    )}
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
  );
}

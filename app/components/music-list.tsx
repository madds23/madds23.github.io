import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMusic } from "@fortawesome/free-solid-svg-icons";

/**
 * A list whose bullets are maroon eighth notes, as used for the award nominees
 * and the show itinerary.
 *
 * `items` is plain text, one line each, in the order given. Text rather than
 * markup is deliberate: `::marker` cannot carry an icon and `list-style-image`
 * needs an asset, while the icon font is already a dependency.
 */
export function MusicList({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2">
          <FontAwesomeIcon
            icon={faMusic}
            aria-hidden="true"
            className="text-madds-maroon shrink-0 mt-[0.4em] h-[0.7em] w-[0.7em]"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

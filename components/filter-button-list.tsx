import FilterButton from "./filter-button";

type FilterButtonListProps = {
  className?: string;
};

export default function FilterButtonList({ className }: FilterButtonListProps) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {filterButtons.map((value) => (
        <FilterButton key={value} text={value}></FilterButton>
      ))}
    </div>
  );
}

//todo: if needed, create a separate type
export const filterButtons: string[] = ["Food", "Lifestyle", "Experiences"];

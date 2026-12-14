import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui";
import { Trash, GripVertical, Pencil, Copy } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";

export function SortableItem({
  id,
  index,
  children,
  onTrashClick,
  onEditClick,
  onCopyClick,
}: {
  id: string;
  index: number;
  children: React.ReactNode;
  onTrashClick: (index: number) => void;
  onEditClick: (index: number) => void;
  onCopyClick: (index: number) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex items-center justify-between p-1.5 border bg-stone-200 rounded cursor-move"
    >
      <div className="flex items-center gap-2">
        <GripVertical width={16} height={16} className="text-stone-500" />
        <span>{children}</span>
      </div>
      <div>
        <Button
          className="cursor-pointer"
          type="button"
          variant="text"
          onClick={(e) => {
            e.stopPropagation();
            onCopyClick(index);
          }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <Copy width={16} height={16} />
        </Button>
        <Button
          className="cursor-pointer"
          type="button"
          variant="text"
          onClick={(e) => {
            e.stopPropagation();
            onEditClick(index);
          }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <Pencil width={16} height={16} />
        </Button>
        <Button
          className="cursor-pointer"
          type="button"
          variant="text"
          onClick={(e) => {
            e.stopPropagation();
            onTrashClick(index);
          }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <Trash width={16} height={16} />
        </Button>
      </div>
    </div>
  );
}

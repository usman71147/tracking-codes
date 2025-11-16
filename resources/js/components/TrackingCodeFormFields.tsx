import Input from "./ui/Input";
import Label from "./ui/Label";
import Textarea from "./ui/Textarea";
import Checkbox from "./ui/Checkbox";
import T from "./T";

interface TrackingCodeFormFieldsProps {
    name: string;
    script: string;
    active?: boolean;
    errors?: {
        name?: string;
        script?: string;
        active?: string;
    };
    onNameChange: (value: string) => void;
    onScriptChange: (value: string) => void;
    onActiveChange?: (value: boolean) => void;
}

export default function TrackingCodeFormFields({
    name,
    script,
    active = true,
    errors,
    onNameChange,
    onScriptChange,
    onActiveChange,
}: TrackingCodeFormFieldsProps) {
    return (
        <div className="space-y-4">
            <div>
                <Label htmlFor="name">
                    <T>Name</T>
                </Label>
                <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => onNameChange(e.target.value)}
                    className="mt-1"
                    placeholder="e.g., Google Analytics"
                />
                {errors?.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
            </div>

            <div>
                <Label htmlFor="script">
                    <T>Tracking Code Script</T>
                </Label>
                <p className="mt-1 text-xs text-gray-600 mb-2">
                    Paste your JavaScript code. The &lt;script&gt; tags will be
                    added automatically. Example:
                </p>
                <Textarea
                    id="script"
                    value={script}
                    onChange={(e) => onScriptChange(e.target.value)}
                    className="mt-1 font-mono text-sm"
                    rows={8}
                    placeholder='function changeText() {\n    document.getElementById("myParagraph").innerHTML = "Text changed!";\n}'
                />
                {errors?.script && (
                    <p className="mt-1 text-sm text-red-600">{errors.script}</p>
                )}
            </div>

            {onActiveChange && (
                <div>
                    <Checkbox
                        id="active"
                        checked={active}
                        onChange={(e) => onActiveChange(e.target.checked)}
                        label="Active"
                    />
                    <p className="mt-1 text-xs text-gray-600">
                        Only active tracking codes will be executed on customer
                        pages.
                    </p>
                    {errors?.active && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.active}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}

import { Card, CardHeader, CardContent } from "@/components/ui/card";

interface SettingsCardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  headerAction?: React.ReactNode;
}

export function SettingsCard({
  title,
  description,
  icon,
  children,
  headerAction
}: SettingsCardProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        <div className="flex items-center space-x-2">
          {icon && <div className="text-muted-foreground">{icon}</div>}
          <div>
            <h2 className="text-lg font-semibold">{title}</h2>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
        </div>
        {headerAction}
      </div>
      <div className="p-4 bg-white rounded-lg">
        {children}
      </div>
    </div>
  );
} 
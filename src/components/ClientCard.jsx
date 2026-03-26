import Button from './Button';
import MaterialIcon from './MaterialIcon';

/**
 * ClientCard component - Displays client information in a card
 * @param {Object} props
 * @param {Object} props.client - Client data
 * @param {function} props.onEdit - Edit handler
 * @param {function} props.onDelete - Delete handler
 * @param {boolean} props.isLoading - Loading state
 */
export default function ClientCard({
  client,
  onEdit = () => {},
  onDelete = () => {},
  isLoading = false,
}) {
  // Status badge styles
  const statusStyles = {
    active: 'bg-green-500/20 text-green-700 dark:text-green-400',
    inactive: 'bg-gray-500/20 text-gray-700 dark:text-gray-400',
    prospect: 'bg-blue-500/20 text-blue-700 dark:text-blue-400',
  };

  const statusIcon = {
    active: 'check_circle',
    inactive: 'cancel',
    prospect: 'info',
  };

  const currentStatusStyle = statusStyles[client.status] || statusStyles.active;
  const currentStatusIcon = statusIcon[client.status] || 'check_circle';

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-surface-container p-6 rounded-xl border border-outline hover:border-primary transition-colors">
      {/* Header with Status */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-headline text-lg font-bold text-on-surface mb-1">
            {client.name}
          </h3>
          <p className="text-sm text-on-surface-variant">{client.company}</p>
        </div>

        {/* Status Badge */}
        <div
          className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-4 ${currentStatusStyle}`}
        >
          <MaterialIcon icon={currentStatusIcon} className="text-sm" />
          <span className="capitalize">{client.status}</span>
        </div>
      </div>

      {/* Contact Info */}
      <div className="space-y-3 mb-6 py-4 border-y border-outline">
        {/* Email */}
        <div className="flex items-center gap-3">
          <MaterialIcon
            icon="alternate_email"
            className="text-on-surface-variant text-sm"
          />
          <div className="flex-1">
            <p className="text-xs text-on-surface-variant">Email</p>
            <p className="text-sm text-on-surface break-all">{client.email}</p>
          </div>
        </div>

        {/* Phone */}
        {client.phone && (
          <div className="flex items-center gap-3">
            <MaterialIcon
              icon="phone"
              className="text-on-surface-variant text-sm"
            />
            <div className="flex-1">
              <p className="text-xs text-on-surface-variant">Phone</p>
              <p className="text-sm text-on-surface">{client.phone}</p>
            </div>
          </div>
        )}
      </div>

      {/* Metadata */}
      <div className="flex items-center justify-between text-xs text-on-surface-variant mb-6">
        <div>
          <p className="text-xs">Created {formatDate(client.created_at)}</p>
        </div>
        {client.updated_at && client.created_at !== client.updated_at && (
          <div>
            <p className="text-xs">Updated {formatDate(client.updated_at)}</p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button
          onClick={() => onEdit(client)}
          variant="secondary"
          disabled={isLoading}
          className="flex-1 !p-2"
          icon="edit"
        >
          Edit
        </Button>
        <Button
          onClick={() => onDelete(client)}
          variant="tertiary"
          disabled={isLoading}
          className="flex-1 !p-2"
          icon="delete"
        >
          Delete
        </Button>
      </div>
    </div>
  );
}

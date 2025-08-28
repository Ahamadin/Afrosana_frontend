import Card from '../ui/Card';

const ChartCard = ({ title, children, actions }) => {
    return (
        <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-dark-text">
                    {title}
                </h3>
                {actions && (
                    <div className="flex space-x-2">
                    {actions}
                    </div>
                )}
            </div>
                {children}
        </Card>
    );
};

export default ChartCard;
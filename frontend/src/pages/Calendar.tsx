import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Calendar as CalendarIcon } from 'lucide-react';

export const Calendar: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Economic Calendar</h1>
                    <p className="text-muted-foreground">Upcoming financial events and indicators</p>
                </div>
            </div>

            <Card className="text-center py-16">
                <CardContent>
                    <div className="flex justify-center mb-4">
                        <div className="p-4 bg-primary/10 rounded-full">
                            <CalendarIcon className="w-8 h-8 text-primary" />
                        </div>
                    </div>
                    <h2 className="text-xl font-semibold mb-2">Calendar Coming Soon</h2>
                    <p className="text-muted-foreground max-w-md mx-auto">
                        We are currently integrating with the economic calendar API to bring you real-time financial events.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};

export default Calendar;

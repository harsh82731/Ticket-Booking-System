#include <iostream>
#include <queue>
#include <string>
using namespace std;

struct Ticket {
    int id;
    string name;
};

queue<Ticket> ticketQueue;
int ticketCounter = 1;

void bookTicket(string name) {
    Ticket newTicket = { ticketCounter++, name };
    ticketQueue.push(newTicket);
    cout << "Ticket booked for: " << name << " | Ticket ID: " << newTicket.id << endl;
}

void showQueue() {
    queue<Ticket> temp = ticketQueue;
    cout << "\nCurrent Queue:\n";
    while (!temp.empty()) {
        cout << "Ticket ID: " << temp.front().id << " | Name: " << temp.front().name << endl;
        temp.pop();
    }
}

int main() {
    string name;
    int choice;
    while (true) {
        cout << "\n1. Book Ticket\n2. Show Queue\n3. Exit\nEnter your choice: ";
        cin >> choice;
        cin.ignore();  // Clear buffer
        switch (choice) {
            case 1:
                cout << "Enter your name: ";
                getline(cin, name);
                bookTicket(name);
                break;
            case 2:
                showQueue();
                break;
            case 3:
                exit(0);
            default:
                cout << "Invalid choice!" << endl;
        }
    }
    return 0;
}

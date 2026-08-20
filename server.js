// 1. Load the PLC library we installed
const NodeS7 = require('nodes7');
const plc = new NodeS7();

// 2. Make a simple cheat-sheet of your PLC variables
// Format is: Name: 'DataBlock, Type and Address'
const myTags = {
    Start: 'DB1,X0.0',     // A True/False switch at position 0.0
    Stop: 'DB1,X0.1',      // A True/False switch at position 0.1
    Value_1: 'DB1,INT2',   // A whole number at position 2.0
    Value_2: 'DB1,REAL4'   // A decimal number at position 4.0
};

// 3. Set the network address of your Siemens PLC
const plcSettings = {
    port: 102,
    host: '192.168.20.26',
    rack: 0,
    slot: 1
};

console.log("Connecting to the PLC...");

// 4. Dial the PLC's phone number (Connect)
plc.initiateConnection(plcSettings, function(err) {
    if (err) {
        console.log("Connection failed! Is the cable plugged in?");
        return; // Stop the script here if there is an error
    }
    
    console.log("Connected successfully!");
    
    // 5. Hand the cheat-sheet to the library so it knows what the names mean
    plc.setTranslationCB(function(tag) { return myTags[tag]; });
    
    // 6. Tell the library exactly which tags we want to look at
    plc.addItems(['Start', 'Stop', 'Value_1', 'Value_2']);
    
    // 7. ACTION 1: Read the live data from the PLC
    plc.readAllItems(function(err, data) {
        console.log("--- Live PLC Data ---");
        console.log(data); // This prints { Start: true, Stop: false... }
        
        // 8. ACTION 2: Write new data into the PLC
        console.log("Changing PLC values now...");
        
        // Target: ['Variable_Name'], New Value: [Data]
        plc.writeItems(['Start', 'Value_1'], [true, 250], function(err) {
            console.log("Done! 'Start' is now TRUE and 'Value_1' is now 250.");
            
            // 9. Hang up the phone cleanly when finished
            plc.dropConnection(function() {
                console.log("Disconnected from PLC safely.");
            });
        });
    });
});
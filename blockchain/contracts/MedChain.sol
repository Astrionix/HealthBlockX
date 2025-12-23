// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract MedChain {
    struct Record {
        string ipfsCid;
        string fileName;
        string fileType;
        uint256 timestamp;
        address owner;
    }

    struct Access {
        bool isGiven;
        uint256 requestTime;
        uint256 approvedTime;
    }

    mapping(bytes32 => Record) public records; // hash(owner + timestamp) -> Record
    mapping(address => bytes32[]) public patientRecords;
    
    // doctor -> patient -> access status
    mapping(address => mapping(address => bool)) public authorizedDoctors;
    
    // Access logs
    event RecordUploaded(address indexed owner, bytes32 indexed recordId, string ipfsCid);
    event AccessGranted(address indexed patient, address indexed doctor);
    event AccessRevoked(address indexed patient, address indexed doctor);

    function uploadRecord(string memory _ipfsCid, string memory _fileName, string memory _fileType) public {
        bytes32 recordId = keccak256(abi.encodePacked(msg.sender, block.timestamp, _fileName));
        
        records[recordId] = Record({
            ipfsCid: _ipfsCid,
            fileName: _fileName,
            fileType: _fileType,
            timestamp: block.timestamp,
            owner: msg.sender
        });
        
        patientRecords[msg.sender].push(recordId);
        emit RecordUploaded(msg.sender, recordId, _ipfsCid);
    }

    function grantAccess(address _doctor) public {
        authorizedDoctors[_doctor][msg.sender] = true;
        emit AccessGranted(msg.sender, _doctor);
    }

    function revokeAccess(address _doctor) public {
        authorizedDoctors[_doctor][msg.sender] = false;
        emit AccessRevoked(msg.sender, _doctor);
    }

    function checkAccess(address _doctor, address _patient) public view returns (bool) {
        return authorizedDoctors[_doctor][_patient];
    }
    
    function getPatientRecords(address _patient) public view returns (bytes32[] memory) {
        // Only allow if caller is owner or authorized doctor
        require(msg.sender == _patient || authorizedDoctors[msg.sender][_patient], "Unauthorized");
        return patientRecords[_patient];
    }
}

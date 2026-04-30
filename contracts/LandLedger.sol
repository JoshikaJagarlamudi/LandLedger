// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract LandLedger {

    struct Land {
        uint id;
        address owner;
        string location;
        uint area;
    }

    mapping(uint => Land) public lands;
    uint public landCount;

    function registerLand(string memory _location, uint _area) public {
        landCount++;
        lands[landCount] = Land(landCount, msg.sender, _location, _area);
    }

    function transferOwnership(uint _landId, address _newOwner) public {
        require(lands[_landId].owner == msg.sender, "Not owner");
        lands[_landId].owner = _newOwner;
    }

    function getLand(uint _landId) public view returns (Land memory) {
        return lands[_landId];
    }
}
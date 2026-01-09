// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract VibeFaucet is Initializable, OwnableUpgradeable, UUPSUpgradeable {
    IERC20 public token;
    uint256 public tokenAmount;
    uint256 public ethAmount;
    mapping(address => uint256) public lastClaim;

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers();
    }

    function initialize(
        address _token,
        uint256 _tokenAmount,
        uint256 _ethAmount,
        address initialOwner
    ) initializer public {
        __Ownable_init(initialOwner);
        __UUPSUpgradeable_init();
        token = IERC20(_token);
        tokenAmount = _tokenAmount;
        ethAmount = _ethAmount;
    }

    function claim() public {
        require(block.timestamp > lastClaim[msg.sender] + 1 days, "Wait 24h between claims");
        
        lastClaim[msg.sender] = block.timestamp;

        if (ethAmount > 0 && address(this).balance >= ethAmount) {
            payable(msg.sender).transfer(ethAmount);
        }

        if (address(token) != address(0) && tokenAmount > 0) {
            token.transfer(msg.sender, tokenAmount);
        }
    }

    function setAmounts(uint256 _tokenAmount, uint256 _ethAmount) public onlyOwner {
        tokenAmount = _tokenAmount;
        ethAmount = _ethAmount;
    }

    receive() external payable {}

    function _authorizeUpgrade(address newImplementation) internal override onlyOwner {}
}

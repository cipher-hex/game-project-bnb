import { ethers } from "ethers";

/**
 * Get gas parameters. Uses legacy gasPrice for networks that don't support
 * EIP-1559 (e.g. BNB Smart Chain Testnet), and EIP-1559 params for others.
 */
export const getGasParams = async (provider) => {
  try {
    const feeData = await provider.getFeeData();
    const block = await provider.getBlock("latest");
    const baseFee = block.baseFeePerGas;

    // If baseFee is null/undefined the network doesn't support EIP-1559
    if (!baseFee) {
      // Legacy transaction (BNB, etc.)
      const gasPrice = feeData.gasPrice
        ? feeData.gasPrice.mul(110).div(100) // add 10% buffer
        : ethers.utils.parseUnits("10", "gwei");
      return { gasPrice, type: 0 };
    }

    // EIP-1559 transaction
    const maxPriorityFeePerGas = feeData.maxPriorityFeePerGas
      ? feeData.maxPriorityFeePerGas
      : ethers.utils.parseUnits("2", "gwei");

    const maxFeePerGas = baseFee.mul(2).add(maxPriorityFeePerGas);
    const minMaxFeePerGas = ethers.utils.parseUnits("20", "gwei");
    const finalMaxFeePerGas = maxFeePerGas.gt(minMaxFeePerGas)
      ? maxFeePerGas
      : minMaxFeePerGas;

    return {
      maxFeePerGas: finalMaxFeePerGas,
      maxPriorityFeePerGas,
      type: 2,
    };
  } catch (error) {
    console.error("Error getting gas params:", error);
    // Safe legacy fallback
    return {
      gasPrice: ethers.utils.parseUnits("10", "gwei"),
      type: 0,
    };
  }
};

/**
 * Send transaction with proper gas parameters
 */
export const sendTransactionWithGas = async (
  contract,
  methodName,
  args,
  provider,
) => {
  const gasParams = await getGasParams(provider);

  // Estimate gas limit
  let gasLimit;
  try {
    gasLimit = await contract.estimateGas[methodName](...args);
    // Add 20% buffer to gas limit
    gasLimit = gasLimit.mul(120).div(100);
  } catch (error) {
    console.error("Gas estimation failed, using default:", error);
    gasLimit = ethers.BigNumber.from(500000); // Default gas limit
  }

  // Send transaction with gas parameters
  const tx = await contract[methodName](...args, {
    ...gasParams,
    gasLimit,
  });

  return tx;
};

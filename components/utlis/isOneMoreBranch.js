export const isOneMoreBranch = (data = {}) => {
  const branches = data?.data?.branchAdmin;
  const branch =
    Array?.isArray(branches) && branches?.length === 1
      ? {
          id: branches?.[0]?.branch?.id,
          name: branches?.[0]?.branch?.name,
        }
      : null;
  return branch;
};

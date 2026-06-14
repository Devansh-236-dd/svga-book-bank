var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentResult, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn, _a;
import { $ as Subscribable, a0 as shallowEqualObjects, a1 as hashKey, a2 as getDefaultState, a3 as notifyManager, q as useQueryClient, r as reactExports, a4 as noop, a5 as shouldThrowError, h as useAnonActor, t as useQuery, a6 as userPublicToUser } from "./index-DbU4Zowp.js";
var MutationObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client).getMutationCache().build(__privateGet(this, _client), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client = new WeakMap(), _currentResult = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn = function(action) {
  notifyManager.batch(() => {
    var _a2, _b, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult).variables;
      const onMutateResult = __privateGet(this, _currentResult).context;
      const context = {
        client: __privateGet(this, _client),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult));
    });
  });
}, _a);
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
function getStudentToken() {
  const simple = localStorage.getItem("svga_token");
  if (simple) return simple;
  try {
    const raw = localStorage.getItem("svga_student_session");
    if (!raw) return "";
    const s = JSON.parse(raw);
    if (Date.now() > s.expiresAt) return "";
    return s.token ?? "";
  } catch {
    return "";
  }
}
function getAdminToken() {
  try {
    const raw = localStorage.getItem("svga_admin_session");
    if (!raw) return "";
    const s = JSON.parse(raw);
    if (Date.now() > s.expiresAt) return "";
    return s.token ?? "";
  } catch {
    return "";
  }
}
function canisterBookToBook(b) {
  return {
    _id: b.bookId,
    bookId: b.bookId,
    title: b.title,
    author: b.author,
    edition: b.edition,
    publisher: b.publisher,
    category: b.category,
    quantity: Number(b.quantity),
    availableQuantity: Number(b.availableCount),
    availableCount: Number(b.availableCount),
    createdAt: new Date(Number(b.createdAt) / 1e6).toISOString()
  };
}
function canisterRequestToBookRequest(r) {
  const createdAt = typeof r.createdAt === "bigint" ? new Date(Number(r.createdAt) / 1e6).toISOString() : String(r.createdAt);
  return {
    _id: r.requestId,
    requestId: r.requestId,
    userId: r.userId,
    studentName: r.studentName,
    studentAadhaar: r.studentAadhaar,
    studentPhone: r.studentPhone,
    studentCourse: r.studentCourse,
    studentId: r.studentId,
    studentEmail: r.studentEmail ?? "",
    studentYear: r.studentYear ?? "",
    selectedBookIds: r.selectedBookIds,
    selectedBooks: [],
    requestedBooks: r.requestedBooks.map((rb) => ({
      title: rb.title,
      author: rb.author,
      edition: rb.edition,
      publisher: rb.publisher,
      imageUrl: rb.imageUrl
    })),
    bookDecisions: (r.bookDecisions ?? []).map((bd) => ({
      bookId: bd.bookId,
      bookName: bd.bookName,
      bookNumber: bd.bookNumber,
      inventoryId: bd.inventoryId,
      decision: String(
        bd.decision
      ),
      reason: bd.reason ?? void 0,
      expectedReturnDate: bd.expectedReturnDate ? new Date(Number(bd.expectedReturnDate) / 1e6).toISOString() : void 0,
      currentHolder: bd.currentHolder ?? void 0,
      procurementCreated: bd.procurementCreated
    })),
    specialRequests: (r.specialRequests ?? []).map((sr) => ({
      title: sr.title,
      author: sr.author,
      edition: sr.edition,
      publisher: sr.publisher,
      status: String(sr.status),
      reason: sr.reason ?? void 0,
      procurementId: sr.procurementId ?? void 0,
      expectedAvailabilityDate: sr.expectedAvailabilityDate ?? void 0
    })),
    status: r.status,
    challanGenerated: !!r.challanData,
    challanData: r.challanData,
    createdAt
  };
}
function canisterAnalyticsToAnalytics(a) {
  return {
    totalStudents: Number(a.totalStudents),
    activeMembers: Number(a.totalStudents),
    totalBooks: Number(a.totalBooks),
    totalIssuedBooks: Number(a.approvedRequests),
    pendingRequests: Number(a.pendingRequests),
    approvedRequests: Number(a.approvedRequests),
    procuredRequests: 0,
    rejectedRequests: Number(a.rejectedRequests),
    returnedRequests: Number(a.returnedRequests),
    totalRevenue: 0,
    lowStockBooks: Number(a.lowStockBooks),
    requestsOverTime: (a.requestsOverTime ?? []).map(([k, v]) => [
      k,
      Number(v)
    ]),
    booksByCategory: (a.booksByCategory ?? []).map(([k, v]) => [k, Number(v)]),
    courseDistribution: []
  };
}
function canisterTimelineToItem(e) {
  var _a2;
  const days = Number(e.daysUntilReturn ?? 0);
  const urgency = days < 0 ? "overdue" : days <= 2 ? "red" : days <= 5 ? "yellow" : "green";
  return {
    requestId: e.requestId,
    studentName: e.studentName,
    studentId: e.studentId,
    bookTitle: ((_a2 = e.bookTitles) == null ? void 0 : _a2[0]) ?? "",
    bookAuthor: "",
    returnDate: e.returnDate ? new Date(Number(e.returnDate) / 1e6).toISOString() : "",
    daysRemaining: days,
    urgency
  };
}
function canisterReservationToReservation(r) {
  return {
    id: r.id,
    studentId: r.studentId,
    bookId: r.bookId,
    requestDate: new Date(Number(r.requestDate) / 1e6).toISOString(),
    expectedAvailabilityDate: r.expectedAvailabilityDate ? new Date(Number(r.expectedAvailabilityDate) / 1e6).toISOString() : void 0,
    status: r.status
  };
}
function canisterProcurementToProcurement(p) {
  return {
    id: p.id,
    studentId: p.studentId,
    bookTitle: p.bookTitle,
    bookId: p.bookId ?? void 0,
    author: p.author ?? void 0,
    edition: p.edition ?? void 0,
    publisher: p.publisher ?? void 0,
    requestDate: new Date(Number(p.requestDate) / 1e6).toISOString(),
    urgency: p.urgency === "Required" ? "Required" : "Optional",
    status: p.status
  };
}
function canisterTransferToTransfer(t) {
  return {
    id: t.id,
    bookId: t.bookId,
    fromStudentId: t.fromStudentId,
    toStudentId: t.toStudentId,
    transferDate: new Date(Number(t.transferDate) / 1e6).toISOString(),
    adminNotes: t.adminNotes ?? void 0,
    challanId: t.challanId ?? void 0
  };
}
function useGetBookLifecycleFlow() {
  const { actor, isFetching } = useAnonActor();
  const [isVisible, setIsVisible] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const handler = () => setIsVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);
  return useQuery({
    queryKey: ["bookLifecycleFlow"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const items = await actor.getBookLifecycleFlow(adminToken);
      return items.map((item) => ({
        bookId: item.bookId,
        bookTitle: item.bookTitle,
        currentHolder: item.currentHolder ? {
          userId: item.currentHolder.userId,
          name: item.currentHolder.name,
          issueDate: new Date(
            Number(item.currentHolder.issueDate) / 1e6
          ).toISOString(),
          returnDate: item.currentHolder.returnDate ? new Date(
            Number(item.currentHolder.returnDate) / 1e6
          ).toISOString() : void 0
        } : void 0,
        nextReservedStudent: item.nextReservedStudent ? {
          userId: item.nextReservedStudent.userId,
          name: item.nextReservedStudent.name,
          reservationDate: new Date(
            Number(item.nextReservedStudent.reservationDate) / 1e6
          ).toISOString()
        } : void 0
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    retry: false,
    refetchInterval: isVisible ? 3e4 : false
  });
}
function useGetAdminNotifications() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["adminNotifications"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const notifs = await actor.getAdminNotifications(adminToken);
      return notifs.map((n) => ({
        id: n.id,
        title: n.title,
        message: n.message,
        isRead: n.isRead,
        timestamp: new Date(Number(n.timestamp) / 1e6).toISOString(),
        actionUrl: n.actionUrl ?? void 0,
        kind: String(n.kind)
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    retry: false
  });
}
function useGetAdminUnreadCount() {
  const { actor, isFetching } = useAnonActor();
  const [isVisible, setIsVisible] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const handler = () => setIsVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);
  return useQuery({
    queryKey: ["adminUnreadCount"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const count = await actor.getUnreadCount(adminToken);
      return Number(count);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    retry: false,
    refetchInterval: isVisible ? 3e4 : false
  });
}
function useAdminPendingCount() {
  const { actor, isFetching } = useAnonActor();
  const [isVisible, setIsVisible] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const handler = () => setIsVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);
  return useQuery({
    queryKey: ["adminPendingCount"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const count = await actor.getAdminPendingCount(adminToken);
      return Number(count);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    retry: false,
    refetchInterval: isVisible ? 3e4 : false
  });
}
function canisterNotificationToNotification(n) {
  return {
    id: n.id,
    userId: n.userId,
    kind: n.kind,
    title: n.title,
    message: n.message,
    actionUrl: n.actionUrl ?? void 0,
    timestamp: Number(n.timestamp) / 1e6,
    isRead: n.isRead
  };
}
function useSendOtp() {
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      aadhaarNumber,
      phone
    }) => {
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.sendOtp(aadhaarNumber, phone);
      if (result.__kind__ === "err") throw new Error(result.err);
      return { otp: result.ok.otp, demo: result.ok.demo };
    }
  });
}
function useVerifyOtpAndLogin() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      aadhaarNumber,
      otp,
      name = "",
      phone = "",
      course = "",
      college = ""
    }) => {
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.verifyOtpAndLogin(
        aadhaarNumber,
        otp,
        name,
        phone,
        course,
        college
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      const user = userPublicToUser(result.ok.user);
      return { token: result.ok.token, user, userId: user._id };
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["currentUser"] })
  });
}
function useStudentSignupAndPay() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      aadhaarNumber,
      otp,
      name,
      firstName = "",
      middleName = "",
      grandFatherName = "",
      surname = "",
      email = "",
      phone,
      course,
      college = "",
      profileImageUrl = "",
      birthDate = "",
      parentsContact = "",
      nativePlace = "",
      educationLevel = "",
      educationSpecialization = "",
      occupation = "",
      occupationOther = "",
      officialSurname = "",
      academicYear = "",
      currentLocation = "",
      courseName = ""
    }) => {
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.studentSignupAndPay(
        aadhaarNumber,
        otp,
        name,
        phone,
        course,
        college,
        profileImageUrl
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      const token = result.ok.token;
      const user = userPublicToUser(result.ok.user);
      if (token && (firstName || middleName || grandFatherName || surname)) {
        actor.updateStudentProfile(token, {
          firstName,
          middleName,
          grandFatherName,
          surname,
          email,
          course,
          courseName,
          college,
          academicYear,
          birthDate,
          parentContact: parentsContact,
          nativePlace,
          educationLevel,
          educationSpecialization,
          occupation,
          occupationOther,
          officialSurname,
          currentLocation
        }).catch(() => {
        });
      }
      const enrichedUser = {
        ...user,
        firstName: firstName || user.firstName,
        middleName: middleName || user.middleName,
        grandFatherName: grandFatherName || user.grandFatherName,
        surname: surname || user.surname,
        email: email || user.email,
        membershipStatus: "PAID",
        paymentStatus: "SUCCESS"
      };
      return { token, user: enrichedUser, userId: enrichedUser._id };
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["currentUser"] })
  });
}
function useForgotPassword() {
  return useMutation({ mutationFn: async (_email) => "" });
}
function useResetPassword() {
  return useMutation({
    mutationFn: async (_args) => ""
  });
}
function useGetStudentQrUrl(userId) {
  return useQuery({
    queryKey: ["studentQrUrl", userId],
    queryFn: () => userId ? Promise.resolve(`${window.location.origin}/student/qr/${userId}`) : Promise.resolve(""),
    enabled: !!userId
  });
}
function useGetQrCodeData(studentId) {
  return useQuery({
    queryKey: ["qrcode", studentId],
    queryFn: () => studentId ? Promise.resolve(`${window.location.origin}/student/qr/${studentId}`) : Promise.resolve(""),
    enabled: !!studentId
  });
}
function useAllBooks() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["books"],
    queryFn: async () => {
      if (!actor) return [];
      const adminToken = getAdminToken();
      if (adminToken) {
        const books2 = await actor.getAllBooks(adminToken);
        return books2.filter((b) => !b.isDeleted).map(canisterBookToBook);
      }
      const books = await actor.searchBooks("", "");
      return books.filter((b) => !b.isDeleted).map(canisterBookToBook);
    },
    enabled: !!actor && !isFetching,
    staleTime: 12e4
  });
}
function useSearchBooks(searchTerm, course) {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["books", "search", searchTerm, course],
    queryFn: async () => {
      if (!actor) return [];
      const books = await actor.searchBooks(
        searchTerm,
        course === "All" ? "" : course
      );
      return books.filter((b) => !b.isDeleted).map(canisterBookToBook);
    },
    enabled: !!actor && !isFetching,
    staleTime: 12e4
  });
}
function useBookRecommendations(bookIdOrCourse) {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["books", "recommendations", bookIdOrCourse],
    queryFn: async () => {
      if (!actor || !bookIdOrCourse) return [];
      const books = await actor.getBookRecommendations(bookIdOrCourse);
      return books.filter((b) => !b.isDeleted).map(canisterBookToBook);
    },
    enabled: !!actor && !isFetching && !!bookIdOrCourse
  });
}
function useGetBookById(bookId) {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["book", bookId],
    queryFn: async () => {
      if (!actor || !bookId) return null;
      const result = await actor.getBookById(bookId);
      if (result.__kind__ === "err") return null;
      return canisterBookToBook(result.ok);
    },
    enabled: !!actor && !isFetching && !!bookId
  });
}
function useSearchInventory(searchQuery, category, availabilityFilter, edition = null, sortBy = null) {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: [
      "inventory",
      "search",
      searchQuery,
      category,
      availabilityFilter,
      edition,
      sortBy
    ],
    queryFn: async () => {
      if (!actor) return [];
      const cat = category && category !== "All" ? category : null;
      const avail = availabilityFilter && availabilityFilter !== "All" ? availabilityFilter : null;
      const books = await actor.searchInventory(searchQuery, cat, avail);
      let mapped = books.filter((b) => !b.isDeleted).map(canisterBookToBook);
      if (edition && edition !== "All")
        mapped = mapped.filter(
          (b) => {
            var _a2;
            return ((_a2 = b.edition) == null ? void 0 : _a2.toLowerCase()) === edition.toLowerCase();
          }
        );
      if (sortBy === "title-asc")
        mapped = [...mapped].sort((a, b) => a.title.localeCompare(b.title));
      else if (sortBy === "title-desc")
        mapped = [...mapped].sort((a, b) => b.title.localeCompare(a.title));
      else if (sortBy === "author-asc")
        mapped = [...mapped].sort((a, b) => a.author.localeCompare(b.author));
      else if (sortBy === "newest") mapped = [...mapped].reverse();
      return mapped;
    },
    enabled: !!actor && !isFetching
  });
}
function useAddBook() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async (input) => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.addBook(
        adminToken,
        input.title,
        input.author,
        input.edition ?? "",
        input.publisher ?? "",
        input.category,
        BigInt(input.quantity)
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return canisterBookToBook(result.ok);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["books"] });
      qc.invalidateQueries({ queryKey: ["inventory"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    }
  });
}
function useUpdateBook() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      bookId,
      title,
      author,
      edition,
      publisher,
      category,
      quantity,
      availableCount
    }) => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.updateBook(
        adminToken,
        bookId,
        title,
        author,
        edition,
        publisher,
        category,
        BigInt(quantity),
        BigInt(availableCount)
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return canisterBookToBook(result.ok);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["books"] });
      qc.invalidateQueries({ queryKey: ["inventory"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    }
  });
}
function useDeleteBook() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async (bookId) => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.deleteBook(adminToken, bookId);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["books"] });
      qc.invalidateQueries({ queryKey: ["inventory"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    }
  });
}
function useSeedBooks() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async (books) => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const booksInput = books.map((b) => ({
        title: b.title,
        author: b.author,
        edition: b.edition ?? "",
        publisher: b.publisher ?? "",
        category: b.category ?? "",
        quantity: BigInt(b.quantity)
      }));
      const result = await actor.seedBooks(adminToken, booksInput);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["books"] })
  });
}
function useImportBooksFromCsv() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async (rows) => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const canisterRows = rows.map((r) => ({
        title: r.title,
        author: r.author,
        edition: r.edition ?? "",
        publisher: r.publisher ?? "",
        category: r.category ?? "",
        totalCopies: BigInt(r.quantity ?? 1),
        availableCopies: BigInt(r.quantity ?? 1)
      }));
      const result = await actor.importBooksFromCsv(adminToken, canisterRows);
      if (result.__kind__ === "err") throw new Error(result.err);
      return {
        inserted: Number(result.ok.processed),
        skipped: Number(result.ok.skipped),
        errors: result.ok.errors
      };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["books"] });
      qc.invalidateQueries({ queryKey: ["inventory"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    }
  });
}
function useCheckBookAvailability(bookId) {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["bookAvailability", bookId],
    queryFn: async () => {
      if (!actor || !bookId) return null;
      const result = await actor.checkBookAvailability(bookId);
      if (result.__kind__ === "err") return null;
      const r = result.ok;
      return {
        available: r.available,
        expectedReturnDate: r.expectedReturnDate ? Number(r.expectedReturnDate) / 1e6 : void 0,
        waitingCount: Number(r.waitingCount),
        daysUntilReturn: r.daysUntilReturn ? Number(r.daysUntilReturn) : void 0
      };
    },
    enabled: !!actor && !isFetching && !!bookId,
    staleTime: 3e4
  });
}
function useCreateBookReservation() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      bookId,
      expectedAvailabilityDate
    }) => {
      const token = getStudentToken();
      if (!token) throw new Error("Not authenticated");
      if (!actor) throw new Error("Canister not ready");
      const ts = expectedAvailabilityDate ? BigInt(Math.round(expectedAvailabilityDate * 1e6)) : null;
      const result = await actor.createBookReservation(token, bookId, ts);
      if (result.__kind__ === "err") throw new Error(result.err);
      let queuePosition = 1;
      try {
        const allForBook = await actor.getReservationsForBook(bookId);
        const waitingCount = allForBook.filter(
          (r) => r.status === "Waiting"
        ).length;
        queuePosition = waitingCount;
      } catch {
      }
      return {
        ...canisterReservationToReservation(result.ok),
        queuePosition
      };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myReservations"] });
      qc.invalidateQueries({ queryKey: ["bookAvailability"] });
    }
  });
}
function useGetMyReservations() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["myReservations"],
    queryFn: async () => {
      const token = getStudentToken();
      if (!token || !actor) return [];
      const reservations = await actor.getMyReservations(token);
      return reservations.map(canisterReservationToReservation);
    },
    enabled: !!actor && !isFetching,
    staleTime: 6e4,
    refetchInterval: 3e4,
    refetchIntervalInBackground: false
  });
}
function useGetMyNotifications() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["myNotifications"],
    queryFn: async () => {
      const token = getStudentToken();
      if (!token || !actor) return [];
      const notifications = await actor.getMyNotifications(token);
      return notifications.map(canisterNotificationToNotification).sort((a, b) => b.timestamp - a.timestamp);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3e4,
    refetchIntervalInBackground: false,
    staleTime: 0
  });
}
function useGetUnreadCount() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["unreadCount"],
    queryFn: async () => {
      const token = getStudentToken();
      if (!token || !actor) return 0;
      const count = await actor.getUnreadCount(token);
      return Number(count);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3e4,
    refetchIntervalInBackground: false,
    staleTime: 0
  });
}
function useMarkNotificationRead() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async (notifId) => {
      const token = getStudentToken();
      if (!token) throw new Error("Not authenticated");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.markNotificationRead(token, notifId);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myNotifications"] });
      qc.invalidateQueries({ queryKey: ["unreadCount"] });
    }
  });
}
function useMarkAllNotificationsRead() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async () => {
      const token = getStudentToken();
      if (!token) throw new Error("Not authenticated");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.markAllNotificationsRead(token);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myNotifications"] });
      qc.invalidateQueries({ queryKey: ["unreadCount"] });
    }
  });
}
function useCreateUrgentProcurement() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      bookTitle,
      bookId,
      author,
      edition,
      publisher
    }) => {
      const token = getStudentToken();
      if (!token) throw new Error("Not authenticated");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.createUrgentProcurementRequest(
        token,
        bookTitle,
        bookId ?? null,
        author ?? null,
        edition ?? null,
        publisher ?? null
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return canisterProcurementToProcurement(result.ok);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProcurements"] });
      qc.invalidateQueries({ queryKey: ["allProcurements"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    }
  });
}
function useCreateProcurementRequest() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      bookTitle,
      bookId,
      author,
      edition,
      publisher,
      urgency
    }) => {
      const token = getStudentToken();
      if (!token) throw new Error("Not authenticated");
      if (!actor) throw new Error("Canister not ready");
      const canisterUrgency = urgency;
      const result = await actor.createProcurementRequest(
        token,
        bookTitle,
        bookId ?? null,
        author ?? null,
        edition ?? null,
        publisher ?? null,
        canisterUrgency
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return canisterProcurementToProcurement(result.ok);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProcurements"] });
      qc.invalidateQueries({ queryKey: ["allProcurements"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    }
  });
}
function useGetMyProcurements() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["myProcurements"],
    queryFn: async () => {
      const token = getStudentToken();
      if (!token || !actor) return [];
      const procurements = await actor.getMyProcurements(token);
      return procurements.map(canisterProcurementToProcurement);
    },
    enabled: !!actor && !isFetching,
    staleTime: 6e4,
    refetchInterval: 3e4,
    refetchIntervalInBackground: false
  });
}
function useGetAllProcurements() {
  const { actor, isFetching } = useAnonActor();
  const [isVisible, setIsVisible] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const handler = () => setIsVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);
  return useQuery({
    queryKey: ["allProcurements"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const procurements = await actor.getAllProcurements(adminToken);
      return procurements.map(canisterProcurementToProcurement);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    retry: false,
    refetchInterval: isVisible ? 3e4 : false
  });
}
function useGetInventoryLifecycle() {
  const { actor, isFetching } = useAnonActor();
  const [isVisible, setIsVisible] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const handler = () => setIsVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);
  return useQuery({
    queryKey: ["inventoryLifecycle"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const items = await actor.getInventoryLifecycle(adminToken);
      return items.map((item) => ({
        bookId: item.bookId,
        bookTitle: item.bookTitle,
        author: item.author,
        edition: item.edition,
        publisher: item.publisher,
        totalQuantity: Number(item.totalQuantity),
        availableCount: Number(item.availableCount),
        currentHolders: item.currentHolders.map((h) => ({
          studentId: h.studentId,
          studentName: h.studentName,
          issueDate: new Date(Number(h.issueDate) / 1e6).toISOString(),
          expectedReturnDate: new Date(
            Number(h.expectedReturnDate) / 1e6
          ).toISOString()
        })),
        waitingQueue: item.waitingQueue.map((w) => ({
          studentId: w.studentId,
          studentName: w.studentName,
          reservationDate: new Date(
            Number(w.reservationDate) / 1e6
          ).toISOString()
        })),
        procurementRequests: item.procurementRequests.map(
          canisterProcurementToProcurement
        )
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    retry: false,
    refetchInterval: isVisible ? 3e4 : false
  });
}
function useGetBooksReturningByDate(days = 7) {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["booksReturningByDate", days],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const entries = await actor.getBooksReturningByDate(
        adminToken,
        BigInt(days)
      );
      return entries.map((e) => ({
        requestId: e.requestId,
        bookId: e.bookId,
        bookTitle: e.bookTitle,
        studentId: e.studentId,
        studentName: e.studentName,
        returnDate: new Date(Number(e.returnDate) / 1e6).toISOString(),
        daysUntilReturn: Number(e.daysUntilReturn),
        nextReservedStudent: e.nextReservedStudent ? {
          studentId: e.nextReservedStudent.studentId,
          studentName: e.nextReservedStudent.studentName
        } : void 0
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchInterval: 6e4,
    retry: false
  });
}
function useTransferBook() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      fromStudentId,
      toStudentId,
      bookId,
      adminNotes
    }) => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.transferBook(
        adminToken,
        fromStudentId,
        toStudentId,
        bookId,
        adminNotes ?? null
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return canisterTransferToTransfer(result.ok);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["transferHistory"] });
      qc.invalidateQueries({ queryKey: ["inventoryLifecycle"] });
      qc.invalidateQueries({ queryKey: ["allRequests"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    }
  });
}
function useGetTransferHistory() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["transferHistory"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const transfers = await actor.getTransferHistory(adminToken);
      return transfers.map(canisterTransferToTransfer);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    retry: false
  });
}
function useMyRequests() {
  const { actor, isFetching } = useAnonActor();
  const [isVisible, setIsVisible] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const handler = () => setIsVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);
  return useQuery({
    queryKey: ["myRequests"],
    queryFn: async () => {
      const token = getStudentToken();
      if (!token || !actor) return [];
      const requests = await actor.getMyRequests(token);
      return requests.map(canisterRequestToBookRequest);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchOnMount: true,
    refetchInterval: isVisible ? 3e4 : false
  });
}
function useAllRequests() {
  const { actor, isFetching } = useAnonActor();
  const [isVisible, setIsVisible] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const handler = () => setIsVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);
  return useQuery({
    queryKey: ["allRequests"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken)
        throw new Error("Admin session expired — please log in again");
      if (!actor) throw new Error("Canister not ready");
      const requests = await actor.getAllRequests(adminToken);
      return requests.map(canisterRequestToBookRequest);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    retry: false,
    refetchInterval: isVisible ? 3e4 : false
  });
}
function useSearchRequests(searchQuery, statusFilter, course) {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["requests", "search", searchQuery, statusFilter, course],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken)
        throw new Error("Admin session expired — please log in again");
      if (!actor) throw new Error("Canister not ready");
      const status = null;
      const c = null;
      const requests = await actor.searchRequests(
        adminToken,
        searchQuery,
        status,
        c
      );
      return requests.map(canisterRequestToBookRequest);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchOnMount: true,
    retry: false
  });
}
function useGetMyIssuedBooks() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["myIssuedBooks"],
    queryFn: async () => {
      const token = getStudentToken();
      if (!token || !actor) return [];
      const requests = await actor.getMyIssuedBooks(token);
      return requests.map(canisterRequestToBookRequest);
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateBookRequest() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      selectedBookIds,
      requestedBooks
    }) => {
      const token = getStudentToken();
      if (!token) throw new Error("Not authenticated — please log in again");
      if (!actor) throw new Error("Canister not ready");
      const reqBooks = requestedBooks.map(
        (rb) => ({
          title: rb.title,
          author: rb.author ?? "",
          edition: rb.edition ?? "",
          publisher: rb.publisher ?? "",
          imageUrl: rb.imageUrl ?? ""
        })
      );
      const result = await actor.createBookRequest(
        token,
        selectedBookIds,
        reqBooks
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return canisterRequestToBookRequest(result.ok);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myRequests"] })
  });
}
function useCreateChallan() {
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async (requestId) => {
      const token = getStudentToken();
      if (!token) throw new Error("Not authenticated");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.getRequestById(token, requestId);
      if (result.__kind__ === "err") throw new Error(result.err);
      const req = result.ok;
      const userId = req.userId;
      const qrUrl = `${window.location.origin}/student/qr/${userId}`;
      return {
        challanData: {
          requestId: req.requestId,
          studentName: req.studentName,
          studentAadhaar: req.studentAadhaar,
          studentCourse: req.studentCourse,
          selectedBookIds: req.selectedBookIds,
          requestedBooks: req.requestedBooks,
          status: req.status,
          createdAt: req.createdAt
        },
        qrCodeDataUrl: qrUrl,
        requestId
      };
    }
  });
}
function useSearchStudents(searchQuery, course, membershipStatus) {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["students", "search", searchQuery, course, membershipStatus],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken)
        throw new Error("Admin session expired — please log in again");
      if (!actor) throw new Error("Canister not ready");
      const c = course && course !== "All" ? course : null;
      const ms = membershipStatus && membershipStatus !== "All" ? membershipStatus : null;
      const users = await actor.searchStudents(adminToken, searchQuery, c, ms);
      return users.map(userPublicToUser);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchOnMount: true,
    retry: false
  });
}
function useGetStudentProfile(userId) {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["studentProfile", userId],
    queryFn: async () => {
      if (!userId || !actor) return null;
      const result = await actor.getStudentProfile(userId);
      return result ? userPublicToUser(result) : null;
    },
    enabled: !!actor && !isFetching && !!userId
  });
}
function useAdminLogin() {
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      username,
      password
    }) => {
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.adminLogin(username, password);
      if (result.__kind__ === "err") throw new Error(result.err);
      return { token: result.ok.token, expiresAt: result.ok.expiresAt };
    }
  });
}
function useAnalyticsData() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["analytics"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken)
        throw new Error("Admin session expired — please log in again");
      if (!actor) throw new Error("Canister not ready");
      const data = await actor.getAnalyticsData(adminToken);
      return canisterAnalyticsToAnalytics(data);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    retry: false
  });
}
function useGetReturnTimeline() {
  const { actor, isFetching } = useAnonActor();
  const [isVisible, setIsVisible] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const handler = () => setIsVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);
  return useQuery({
    queryKey: ["returnTimeline"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const entries = await actor.getReturnTimeline(adminToken);
      return entries.map(canisterTimelineToItem);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: isVisible ? 3e4 : false,
    retry: false
  });
}
function useSetReturnDate() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      requestId,
      returnDate
    }) => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const ts = typeof returnDate === "bigint" ? returnDate : BigInt(new Date(String(returnDate)).getTime()) * BigInt(1e6);
      const result = await actor.setReturnDate(adminToken, requestId, ts);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["returnTimeline"] });
      qc.invalidateQueries({ queryKey: ["allRequests"] });
      qc.invalidateQueries({ queryKey: ["requests"] });
    }
  });
}
function usePaymentStatus() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["paymentStatus"],
    queryFn: async () => {
      const token = getStudentToken();
      if (!token || !actor) return null;
      try {
        const result = await actor.getPaymentStatus(token);
        if (result.__kind__ === "err") return null;
        const p = result.ok;
        return {
          _id: p.paymentId,
          userId: p.userId,
          amount: Number(p.amount),
          status: p.status,
          createdAt: new Date(Number(p.createdAt) / 1e6).toISOString()
        };
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching
  });
}
function useGetCollectionQueue() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["collectionQueue"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken)
        throw new Error("Admin session expired — please log in again");
      if (!actor) throw new Error("Canister not ready");
      return await actor.getCollectionQueue(adminToken);
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchOnMount: true,
    retry: false
  });
}
function useGetAuditLog() {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["auditLog"],
    queryFn: async () => {
      const adminToken = getAdminToken();
      if (!adminToken)
        throw new Error("Admin session expired — please log in again");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.getAuditLog(
        adminToken,
        null,
        null,
        null,
        null
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchOnMount: true,
    retry: false
  });
}
function useCompleteApproval() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      requestId,
      collectionDate,
      collectionTime,
      collectionLocation,
      adminName
    }) => {
      const adminToken = getAdminToken();
      if (!adminToken)
        throw new Error("Admin session expired — please log in again");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.completeApproval(
        adminToken,
        requestId,
        collectionDate,
        collectionTime,
        collectionLocation,
        adminName
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["requests"] });
      qc.invalidateQueries({ queryKey: ["allRequests"] });
      qc.invalidateQueries({ queryKey: ["collectionOrders"] });
    }
  });
}
function useGetCollectionOrderForRequest(requestId) {
  const { actor, isFetching } = useAnonActor();
  const studentToken = localStorage.getItem("svga_token") || (() => {
    try {
      const raw = localStorage.getItem("svga_student_session");
      if (!raw) return "";
      const s = JSON.parse(raw);
      if (Date.now() > s.expiresAt) return "";
      return s.token ?? "";
    } catch {
      return "";
    }
  })();
  return useQuery({
    queryKey: ["collectionOrder", requestId],
    queryFn: async () => {
      if (!requestId || !actor) return null;
      const token = getAdminToken() || studentToken;
      if (!token) return null;
      const result = await actor.getCollectionOrder(token, requestId);
      if (result.__kind__ === "err") return null;
      const o = result.ok;
      return {
        orderId: o.orderId,
        orderNumber: o.orderNumber,
        collectionDate: o.collectionDate,
        collectionTime: o.collectionTime,
        collectionLocation: o.collectionLocation,
        bookDecisions: o.bookDecisions.map((bd) => ({
          bookId: bd.bookId,
          bookName: bd.bookName,
          bookNumber: bd.bookNumber,
          inventoryId: bd.inventoryId,
          decision: bd.decision,
          reason: bd.reason ?? void 0,
          expectedReturnDate: bd.expectedReturnDate ? new Date(Number(bd.expectedReturnDate) / 1e6).toISOString() : void 0,
          currentHolder: bd.currentHolder ?? void 0,
          procurementCreated: bd.procurementCreated
        })),
        studentId: o.studentId,
        studentName: o.studentName,
        requestId: o.requestId,
        adminName: o.adminName,
        generatedAt: new Date(Number(o.generatedAt) / 1e6).toISOString(),
        challanId: o.challanId ?? void 0,
        studentEmail: o.studentEmail,
        studentPhone: o.studentPhone,
        studentCourse: o.studentCourse,
        status: o.status
      };
    },
    enabled: !!requestId && !!actor && !isFetching,
    staleTime: 0,
    retry: false,
    refetchInterval: 1e4
  });
}
function toDecisionStatus(d) {
  if (!d) return void 0;
  if (typeof d === "string") return d.toLowerCase();
  if (typeof d === "object" && d !== null) {
    const key = Object.keys(d)[0];
    return key ? key.toLowerCase() : void 0;
  }
  return void 0;
}
function canisterBookDetailToItem(b) {
  return {
    bookId: b.bookId,
    title: b.title,
    bookNumber: b.bookNumber,
    inventoryId: b.inventoryId,
    subject: b.subject,
    edition: b.edition,
    author: b.author,
    publisher: b.publisher,
    availabilityStatus: b.availabilityStatus,
    currentHolder: b.currentHolder ?? void 0,
    expectedReturnDate: b.expectedReturnDate ? new Date(Number(b.expectedReturnDate) / 1e6).toISOString() : void 0,
    queueLength: Number(b.queueLength),
    decision: b.decision ? toDecisionStatus(b.decision) : void 0
  };
}
function useGetRequestDetails(requestId) {
  const { actor, isFetching } = useAnonActor();
  return useQuery({
    queryKey: ["requestDetails", requestId],
    queryFn: async () => {
      if (!actor || !requestId) return [];
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      const result = await actor.getRequestDetails(adminToken, requestId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok.books.map(canisterBookDetailToItem);
    },
    enabled: !!actor && !isFetching && !!requestId,
    staleTime: 0,
    retry: false
  });
}
function useApproveBook() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      requestId,
      bookId
    }) => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.approveBook(adminToken, requestId, bookId);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onMutate: async ({ requestId, bookId }) => {
      await qc.cancelQueries({ queryKey: ["requestDetails", requestId] });
      const previous = qc.getQueryData([
        "requestDetails",
        requestId
      ]);
      if (previous) {
        qc.setQueryData(
          ["requestDetails", requestId],
          previous.map(
            (b) => b.bookId === bookId ? { ...b, decision: "approved" } : b
          )
        );
      }
      return { previous };
    },
    onError: (_err, { requestId }, context) => {
      if (context == null ? void 0 : context.previous) {
        qc.setQueryData(["requestDetails", requestId], context.previous);
      }
    },
    onSettled: (_data, _err, { requestId }) => {
      qc.invalidateQueries({ queryKey: ["requestDetails", requestId] });
      qc.invalidateQueries({ queryKey: ["allRequests"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    }
  });
}
function useRejectBook() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      requestId,
      bookId,
      reason
    }) => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.rejectBook(
        adminToken,
        requestId,
        bookId,
        reason ?? null
      );
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onMutate: async ({ requestId, bookId }) => {
      await qc.cancelQueries({ queryKey: ["requestDetails", requestId] });
      const previous = qc.getQueryData([
        "requestDetails",
        requestId
      ]);
      if (previous) {
        qc.setQueryData(
          ["requestDetails", requestId],
          previous.map(
            (b) => b.bookId === bookId ? { ...b, decision: "rejected" } : b
          )
        );
      }
      return { previous };
    },
    onError: (_err, { requestId }, context) => {
      if (context == null ? void 0 : context.previous) {
        qc.setQueryData(["requestDetails", requestId], context.previous);
      }
    },
    onSettled: (_data, _err, { requestId }) => {
      qc.invalidateQueries({ queryKey: ["requestDetails", requestId] });
      qc.invalidateQueries({ queryKey: ["allRequests"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    }
  });
}
function useReserveBookForRequest() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      requestId,
      bookId,
      expectedAvailabilityDate
    }) => {
      const adminToken = getAdminToken();
      if (!adminToken) throw new Error("Admin session expired");
      if (!actor) throw new Error("Canister not ready");
      const ts = expectedAvailabilityDate ? BigInt(Date.parse(expectedAvailabilityDate) * 1e6) : null;
      const result = await actor.reserveBook(adminToken, requestId, bookId, ts);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: (_data, { requestId }) => {
      qc.invalidateQueries({ queryKey: ["requestDetails", requestId] });
      qc.invalidateQueries({ queryKey: ["requests"] });
      qc.invalidateQueries({ queryKey: ["bookAvailability"] });
    }
  });
}
function useUpdateStudent() {
  const qc = useQueryClient();
  const { actor } = useAnonActor();
  return useMutation({
    mutationFn: async ({
      userId,
      firstName,
      middleName,
      grandFatherName,
      surname,
      phone,
      aadhaar,
      course,
      academicYear,
      membershipStatusText,
      issueStatusText
    }) => {
      const adminToken = getAdminToken();
      if (!adminToken)
        throw new Error("Admin session expired — please log in again");
      if (!actor) throw new Error("Canister not ready");
      const result = await actor.updateStudent(
        adminToken,
        userId,
        firstName,
        middleName,
        grandFatherName,
        surname,
        phone,
        aadhaar,
        course,
        academicYear,
        membershipStatusText,
        issueStatusText
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allUsers"] });
      qc.invalidateQueries({ queryKey: ["analyticsData"] });
      qc.invalidateQueries({ queryKey: ["students"] });
    }
  });
}
function useAdminPendingRequests() {
  const { actor, isFetching } = useAnonActor();
  const adminToken = getAdminToken();
  return useQuery({
    queryKey: ["adminPendingRequests"],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getPendingRequests(
        adminToken
      );
    },
    enabled: !!actor && !isFetching && !!adminToken,
    refetchInterval: 3e4
  });
}
function useCompletedForms() {
  const { actor, isFetching } = useAnonActor();
  const adminToken = getAdminToken();
  return useQuery({
    queryKey: ["completedForms"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getCompletedForms(adminToken);
      return raw;
    },
    enabled: !!actor && !isFetching && !!adminToken
  });
}
function useManualBooksToPurchase() {
  const { actor, isFetching } = useAnonActor();
  const adminToken = getAdminToken();
  return useQuery({
    queryKey: ["manualBooksToPurchase"],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getManualBooksToPurchase(
        adminToken
      );
    },
    enabled: !!actor && !isFetching && !!adminToken
  });
}
function useUpdateManualBookStatus() {
  const { actor } = useAnonActor();
  const adminToken = getAdminToken();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      requestId,
      bookTitle,
      newStatus
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.updateManualBookStatus(
        adminToken,
        requestId,
        bookTitle,
        newStatus
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["manualBooksToPurchase"] });
      qc.invalidateQueries({ queryKey: ["completedForms"] });
      qc.invalidateQueries({ queryKey: ["adminPendingRequests"] });
    }
  });
}
export {
  useGetBooksReturningByDate as $,
  useGetBookById as A,
  useGetMyIssuedBooks as B,
  useGetQrCodeData as C,
  useMutation as D,
  useAdminPendingCount as E,
  useAnalyticsData as F,
  useAllRequests as G,
  useGetReturnTimeline as H,
  useGetCollectionQueue as I,
  useGetAllProcurements as J,
  useGetAdminNotifications as K,
  useGetAdminUnreadCount as L,
  useGetBookLifecycleFlow as M,
  useGetRequestDetails as N,
  useCompleteApproval as O,
  useApproveBook as P,
  useRejectBook as Q,
  useReserveBookForRequest as R,
  useAdminPendingRequests as S,
  useCompletedForms as T,
  useManualBooksToPurchase as U,
  useUpdateManualBookStatus as V,
  useSearchInventory as W,
  useGetInventoryLifecycle as X,
  useAddBook as Y,
  useUpdateBook as Z,
  useDeleteBook as _,
  useForgotPassword as a,
  useGetTransferHistory as a0,
  useImportBooksFromCsv as a1,
  useTransferBook as a2,
  useUpdateStudent as a3,
  useSearchStudents as a4,
  useSetReturnDate as a5,
  useSearchRequests as a6,
  useSeedBooks as a7,
  useGetAuditLog as a8,
  useResetPassword as b,
  useSendOtp as c,
  useVerifyOtpAndLogin as d,
  useStudentSignupAndPay as e,
  useAdminLogin as f,
  useMyRequests as g,
  usePaymentStatus as h,
  useGetMyReservations as i,
  useGetStudentQrUrl as j,
  useGetMyNotifications as k,
  useGetUnreadCount as l,
  useMarkNotificationRead as m,
  useMarkAllNotificationsRead as n,
  useCreateBookRequest as o,
  useCreateChallan as p,
  useCreateBookReservation as q,
  useCreateUrgentProcurement as r,
  useCreateProcurementRequest as s,
  useSearchBooks as t,
  useGetStudentProfile as u,
  useAllBooks as v,
  useCheckBookAvailability as w,
  useBookRecommendations as x,
  useGetMyProcurements as y,
  useGetCollectionOrderForRequest as z
};
